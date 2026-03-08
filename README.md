# 🛍️ Clothing Store - Hệ thống Quản lý Cửa hàng Thời trang

Ứng dụng web fullstack quản lý cửa hàng thời trang với giao diện hiện đại, hỗ trợ mua sắm trực tuyến và quản trị hệ thống.

## 📋 Mục lục

- [Tính năng](#-tính-năng)
- [Công nghệ sử dụng](#-công-nghệ-sử-dụng)
- [Yêu cầu hệ thống](#-yêu-cầu-hệ-thống)
- [Cài đặt](#-cài-đặt)
- [Cấu hình](#-cấu-hình)
- [Chạy ứng dụng](#-chạy-ứng-dụng)
- [API Documentation](#-api-documentation)
- [Cấu trúc dự án](#-cấu-trúc-dự-án)
- [Tài khoản mặc định](#-tài-khoản-mặc-định)

## ✨ Tính năng

### Khách hàng
- 🔐 Đăng ký, đăng nhập, quản lý tài khoản
- 🛒 Xem danh sách sản phẩm với bộ lọc đa dạng (danh mục, giá, tìm kiếm)
- 📦 Chi tiết sản phẩm với nhiều biến thể (size, màu sắc)
- 🛍️ Giỏ hàng với cập nhật số lượng real-time
- ❤️ Danh sách yêu thích
- 📝 Đặt hàng và theo dõi trạng thái đơn hàng
- 👤 Quản lý thông tin cá nhân, đổi mật khẩu
- 📍 Quản lý địa chỉ giao hàng

### Quản trị viên
- 📊 Dashboard với biểu đồ thống kê (doanh thu, đơn hàng, trạng thái)
- 📈 Xuất báo cáo PDF và Excel
- 👥 Quản lý người dùng (thêm, sửa, xóa, phân quyền)
- 🏷️ Quản lý danh mục sản phẩm
- 📦 Quản lý sản phẩm và biến thể
- 🚚 Quản lý đơn hàng và cập nhật trạng thái
- 🔒 Phân quyền Admin/User

## 🚀 Công nghệ sử dụng

### Frontend
- **React 19** - UI Library
- **Vite** - Build tool
- **React Router DOM** - Routing
- **Axios** - HTTP Client
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **React Toastify** - Notifications
- **Recharts** - Charts & Visualization
- **jsPDF** - PDF Export
- **xlsx** - Excel Export

### Backend
- **.NET 9.0** - Framework
- **ASP.NET Core Web API** - REST API
- **Entity Framework Core 9** - ORM
- **SQL Server** - Database
- **JWT Authentication** - Security
- **Swagger/OpenAPI** - API Documentation

### Architecture
- **Clean Architecture** (Domain, Application, Infrastructure, WebAPI)
- **Repository Pattern**
- **Dependency Injection**
- **CORS** enabled

## 📦 Yêu cầu hệ thống

- **Node.js** >= 18.x
- **npm** hoặc **yarn**
- **.NET SDK** 9.0.305 hoặc cao hơn
- **SQL Server** 2019 hoặc cao hơn (hoặc SQL Server Express)
- **Visual Studio 2022** hoặc **VS Code** (khuyến nghị)

## 🔧 Cài đặt

### 1. Clone repository

```bash
git clone <repository-url>
cd clothing-store
```

### 2. Cài đặt Frontend

```bash
cd frontend
npm install
```

### 3. Cài đặt Backend

```bash
cd backend
dotnet restore
```

## ⚙️ Cấu hình

### Frontend Configuration

Tạo file `.env` trong thư mục `frontend/`:

```env
VITE_API_URL=https://localhost:7001/api
```

### Backend Configuration

Cập nhật `appsettings.json` trong `backend/WebAPIs/`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=ClothingStoreDB;Trusted_Connection=True;TrustServerCertificate=True;"
  },
  "JwtSettings": {
    "SecretKey": "your-super-secret-key-at-least-32-characters-long",
    "Issuer": "ClothingStoreAPI",
    "Audience": "ClothingStoreClient",
    "ExpiryMinutes": 1440
  }
}
```

### Database Migration

```bash
cd backend/WebAPIs
dotnet ef database update
```

Hoặc sử dụng Package Manager Console trong Visual Studio:

```powershell
Update-Database
```

## 🏃 Chạy ứng dụng

### Chạy Backend

```bash
cd backend/WebAPIs
dotnet run
```

Backend sẽ chạy tại: `https://localhost:7001`

### Chạy Frontend

```bash
cd frontend
npm run dev
```

Frontend sẽ chạy tại: `http://localhost:5173`

### Chạy đồng thời (Development)

Mở 2 terminal:

**Terminal 1 - Backend:**
```bash
cd backend/WebAPIs
dotnet watch run
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## 📚 API Documentation

Sau khi chạy backend, truy cập Swagger UI tại:

```
https://localhost:7001/swagger
```

### Các endpoint chính:

#### Authentication
- `POST /api/Auth/Login` - Đăng nhập
- `POST /api/Auth/Register` - Đăng ký
- `POST /api/Auth/change-password` - Đổi mật khẩu

#### Products
- `GET /api/v1/SanPham` - Lấy danh sách sản phẩm
- `GET /api/v1/SanPham/{id}` - Chi tiết sản phẩm
- `POST /api/v1/SanPham` - Tạo sản phẩm (Admin)
- `PUT /api/v1/SanPham/{id}` - Cập nhật sản phẩm (Admin)
- `DELETE /api/v1/SanPham/{id}` - Xóa sản phẩm (Admin)

#### Categories
- `GET /api/v1/DanhMuc` - Lấy danh sách danh mục
- `POST /api/v1/DanhMuc` - Tạo danh mục (Admin)

#### Cart
- `GET /api/v1/GioHang/my-cart` - Lấy giỏ hàng
- `POST /api/v1/GioHang/add` - Thêm vào giỏ
- `PUT /api/v1/GioHang/{id}` - Cập nhật số lượng
- `DELETE /api/v1/GioHang/{id}` - Xóa khỏi giỏ

#### Orders
- `GET /api/v1/DonHang` - Lấy danh sách đơn hàng
- `POST /api/v1/DonHang` - Tạo đơn hàng
- `PUT /api/v1/DonHang/{id}/status` - Cập nhật trạng thái (Admin)

#### Users (Admin only)
- `GET /api/v1/NguoiDung` - Lấy danh sách người dùng
- `POST /api/v1/NguoiDung` - Tạo người dùng
- `PUT /api/v1/NguoiDung/{id}` - Cập nhật người dùng
- `DELETE /api/v1/NguoiDung/{id}` - Xóa người dùng

## 📁 Cấu trúc dự án

```
clothing-store/
├── backend/
│   ├── Domain/              # Entities, Interfaces
│   ├── Application/         # Business Logic, DTOs, Services
│   ├── Infrastructure/      # Data Access, Repositories
│   └── WebAPIs/            # Controllers, Program.cs
├── frontend/
│   ├── public/             # Static assets
│   └── src/
│       ├── api/            # API clients
│       ├── components/     # Reusable components
│       ├── context/        # React Context (Auth, Cart, Wishlist)
│       ├── layouts/        # Layout components
│       ├── pages/          # Page components
│       │   ├── admin/      # Admin pages
│       │   ├── auth/       # Auth pages
│       │   ├── profile/    # Profile pages
│       │   └── shop/       # Shop pages
│       ├── App.jsx         # Main app component
│       └── main.jsx        # Entry point
└── README.md
```

## 👤 Tài khoản mặc định

Sau khi chạy migration, bạn có thể tạo tài khoản admin thông qua:

1. Đăng ký tài khoản mới qua giao diện
2. Cập nhật role trong database:

```sql
UPDATE NguoiDung 
SET VaiTro = 'Admin' 
WHERE Email = 'your-email@example.com'
```

Hoặc sử dụng Swagger để tạo user với role Admin.

## 🔒 Bảo mật

- JWT Token authentication
- Password hashing
- Role-based authorization (Admin/User)
- CORS configuration
- HTTPS enforced in production

## 📝 Ghi chú

### CORS Configuration
Backend đã được cấu hình CORS cho phép:
- `http://localhost:5173` (Vite default)
- `http://localhost:5174` (Vite alternative)

Nếu frontend chạy ở port khác, cập nhật trong `backend/WebAPIs/Program.cs`

### Database Connection
Đảm bảo SQL Server đang chạy và connection string đúng trong `appsettings.json`

### Port Conflicts
- Backend: 7001 (HTTPS), 5000 (HTTP)
- Frontend: 5173

Nếu port bị conflict, có thể thay đổi trong:
- Backend: `launchSettings.json`
- Frontend: `vite.config.js`

## 🐛 Troubleshooting

### Lỗi CORS
- Kiểm tra URL trong `.env` của frontend
- Kiểm tra CORS policy trong `Program.cs`

### Lỗi Database
- Kiểm tra connection string
- Chạy lại migration: `dotnet ef database update`

### Lỗi JWT
- Kiểm tra SecretKey trong `appsettings.json` (phải >= 32 ký tự)
- Kiểm tra token expiry

### Lỗi 401 Unauthorized
- Đảm bảo đã đăng nhập
- Kiểm tra token trong localStorage
- Kiểm tra role của user (Admin/User)

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Developer

Developed with ❤️ using React & .NET

---

**Happy Coding! 🚀**
