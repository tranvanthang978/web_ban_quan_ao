import { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, User, Menu, X, LogOut, Package, ChevronDown, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ShopLayout = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const { totalItems } = useCart();
  const { wishlist } = useWishlist();
  
  // State quản lý hiển thị
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  // Class chung cho link menu để code gọn hơn
  const navLinkClass = "hover:text-red-600 transition font-medium flex items-center gap-1 h-20";
  const dropdownClass = "absolute top-full left-0 w-48 bg-white shadow-xl rounded-b-lg border-t-2 border-red-600 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50";
  const dropdownItemClass = "block px-4 py-2 hover:bg-red-50 hover:text-red-600 text-sm text-gray-600";

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      
      {/* --- HEADER --- */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="text-3xl font-bold text-red-600 tracking-tighter">
            FashionStore
          </Link>

          {/* MENU CHÍNH (DESKTOP) */}
          <nav className="hidden md:flex gap-8">
            <Link to="/" className={navLinkClass}>Trang chủ</Link>
            <Link to="/shop" className={navLinkClass}>Sản phẩm</Link>

            {/* Dropdown NAM */}
            <div className="group relative cursor-pointer">
              <span className={navLinkClass}>Nam <ChevronDown size={14} /></span>
              <div className={dropdownClass}>
                <Link to="/shop?category=Áo Nam" className={dropdownItemClass} onClick={() => setMobileMenuOpen(false)}>Áo Nam</Link>
                <Link to="/shop?category=Quần Nam" className={dropdownItemClass} onClick={() => setMobileMenuOpen(false)}>Quần Nam</Link>
              </div>
            </div>

            {/* Dropdown NỮ */}
            <div className="group relative cursor-pointer">
              <span className={navLinkClass}>Nữ <ChevronDown size={14} /></span>
              <div className={dropdownClass}>
                <Link to="/shop?category=Áo nữ" className={dropdownItemClass} onClick={() => setMobileMenuOpen(false)}>Áo Nữ</Link>
                <Link to="/shop?category=Quần nữ" className={dropdownItemClass} onClick={() => setMobileMenuOpen(false)}>Quần Nữ</Link>
                
              </div>
            </div>

            <Link to="/shop?category=Phụ kiện" className={navLinkClass}>Phụ kiện</Link>
            <Link to="/wishlist" className={navLinkClass}>Yêu thích</Link>
          </nav>

          {/* ICON BUTTONS */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative">
              <button onClick={() => setSearchOpen(!searchOpen)} className="hover:text-red-600 transition p-2">
                <Search size={22} />
              </button>
              {searchOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-lg border p-4 z-50">
                  <form onSubmit={handleSearch}>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Tìm kiếm..."
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                      autoFocus
                    />
                  </form>
                </div>
              )}
            </div>

            {/* User Account */}
            <div className="relative">
              {isAuthenticated ? (
                <>
                  <button onClick={() => setUserMenuOpen(!userMenuOpen)} className="flex items-center gap-2 hover:text-red-600 transition">
                    <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {user?.hoTen?.charAt(0) || 'U'}
                    </div>
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border py-2 z-50">
                      <Link to="/profile" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50">
                        <Package size={18} /> Đơn hàng
                      </Link>
                      <Link to="/profile/settings" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50">
                        <User size={18} /> Tài khoản
                      </Link>
                      <hr className="my-2" />
                      <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50 text-red-600">
                        <LogOut size={18} /> Đăng xuất
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <Link to="/login" className="hover:text-red-600 p-2"><User size={22} /></Link>
              )}
            </div>

            {/* Wishlist */}
            <Link to="/wishlist" className="relative hover:text-red-600 p-2">
              <Heart size={22} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative hover:text-red-600 p-2">
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Toggle */}
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU (Giản lược để gọn file) */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t p-4 space-y-4 shadow-lg">
             <Link to="/" className="block font-medium" onClick={() => setMobileMenuOpen(false)}>Trang chủ</Link>
             <Link to="/shop" className="block font-medium" onClick={() => setMobileMenuOpen(false)}>Tất cả sản phẩm</Link>
             <div className="pl-4 border-l-2 border-gray-100 space-y-3">
                <p className="text-sm text-gray-400 font-bold uppercase">Nam</p>
                <Link to="/shop?category=Áo Nam" className="block text-gray-600" onClick={() => setMobileMenuOpen(false)}>Áo Nam</Link>
                <Link to="/shop?category=Quần Nam" className="block text-gray-600" onClick={() => setMobileMenuOpen(false)}>Quần Nam</Link>
             </div>
             <div className="pl-4 border-l-2 border-gray-100 space-y-3">
                <p className="text-sm text-gray-400 font-bold uppercase">Nữ</p>
                <Link to="/shop?category=Áo Nữ" className="block text-gray-600" onClick={() => setMobileMenuOpen(false)}>Áo Nữ</Link>
                <Link to="/shop?category=Quần Nữ" className="block text-gray-600" onClick={() => setMobileMenuOpen(false)}>Quần Nữ</Link>
                
             </div>
             <Link to="/shop?category=Phụ kiện" className="block font-medium" onClick={() => setMobileMenuOpen(false)}>Phụ kiện</Link>
          </div>
        )}
      </header>

      {/* Overlay đóng menu khi click ra ngoài */}
      {(userMenuOpen || searchOpen) && (
        <div className="fixed inset-0 z-40" onClick={() => { setUserMenuOpen(false); setSearchOpen(false); }} />
      )}

      {/* --- CONTENT --- */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-gray-100 pt-10 pb-6 border-t">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-red-600">FashionStore</h3>
            <p className="text-gray-500 text-sm">Shop ттα - Nơi bạn khám phá phong cách thời trang hiện đại, tự tin thể hiện cá tính trong từng lựa chọn.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Mua sắm</h4>
            <div className="flex flex-col space-y-2 text-sm text-gray-600">
              <Link to="/shop?categories=Quần Nam,Áo Nam">Thời trang Nam</Link>
              <Link to="/shop?categories=Quần Nữ,Áo Nữ">Thời trang Nữ</Link>
              <Link to="/shop?categories=Phụ kiện">Phụ kiện</Link>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">Hỗ trợ</h4>
            <div className="flex flex-col space-y-2 text-sm text-gray-600">
              <Link to="#">Chính sách đổi trả</Link>
              <Link to="/profile">Tra cứu đơn hàng</Link>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">Liên hệ</h4>
            <p className="text-sm text-gray-600">Email: support@fashionstore.com</p>
            <p className="text-sm text-gray-600">Hotline: 1900 1234</p>
          </div>
        </div>
        <div className="text-center text-gray-400 text-xs border-t mt-8 pt-4">
          © 2026 FashionStore. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default ShopLayout;  