import { createContext, useContext, useState, useEffect } from 'react';
import authApi from '../api/authApi';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Kiểm tra token khi khởi tạo (F5 trang web)
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const token = localStorage.getItem('token');

        if (storedUser && token) {
            try {
                setUser(JSON.parse(storedUser));
            } catch {
                localStorage.removeItem('user');
                localStorage.removeItem('token');
            }
        }
        setLoading(false);
    }, []);

    // --- ĐĂNG NHẬP (Đã cập nhật logic thông minh hơn) ---
    const login = async (credentials) => {
        try {
            const response = await authApi.login(credentials);

            // Debug xem backend trả về gì (F12 -> Console)
            console.log("Login Response:", response); 

            if (response.token) {
                localStorage.setItem('token', response.token);

                // Lấy thông tin user (Ưu tiên lấy trong object nguoiDung, nếu ko có thì lấy ở root)
                const rawUser = response.nguoiDung || response;
                
                // Lấy ID vai trò (Ưu tiên lấy ở root response vì Backend mình vừa gán cứng ở đó)
                // Hoặc lấy trong rawUser
                const roleId = response.vaiTroId || rawUser.vaiTroId;

                // --- LOGIC XÁC ĐỊNH QUYỀN (QUAN TRỌNG) ---
                // 1. Ưu tiên lấy tên trực tiếp (nếu Backend trả về "Admin")
                // 2. Nếu không có tên, check ID (1 là Admin)
                let finalRole = "User";

                if (rawUser.vaiTroTen === 'Admin' || roleId === 1) {
                    finalRole = 'Admin';
                }

                console.log("Quyền chốt hạ:", finalRole);

                // Tạo object user chuẩn để lưu
                const userData = {
                    token: response.token,
                    nguoiDungId: rawUser.nguoiDungId || rawUser.id,
                    tenDangNhap: rawUser.tenDangNhap,
                    hoTen: rawUser.hoTen,
                    email: rawUser.email,
                    avatar: rawUser.avatar,
                    vaiTro: finalRole, // <-- Đã xử lý chuẩn
                };

                localStorage.setItem('user', JSON.stringify(userData));
                setUser(userData);
                return userData;
            }
        } catch (error) {
            console.error("Lỗi đăng nhập:", error);
            throw error;
        }
    };

    // Đăng ký
    const register = async (userData) => {
        const response = await authApi.register(userData);
        return response;
    };

    // Đăng xuất
    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    // Cập nhật thông tin user
    const updateUser = (newUserData) => {
        const updated = { ...user, ...newUserData };
        localStorage.setItem('user', JSON.stringify(updated));
        setUser(updated);
    };

    // Các biến tiện ích
    const isAuthenticated = !!user && !!localStorage.getItem('token');
    const isAdmin = user?.vaiTro === 'Admin'; // Check đúng chữ Admin

    const value = {
        user,
        loading,
        isAuthenticated,
        isAdmin,
        login,
        register,
        logout,
        updateUser
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;