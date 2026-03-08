# 🛍️ Clothing Store - Hệ thống Quản lý Cửa hàng Thời trang

Ứng dụng web fullstack quản lý cửa hàng thời trang với giao diện hiện đại, hỗ trợ mua sắm trực tuyến và quản trị hệ thống.

## 1. Tính năng

### Khách hàng
- 🔐 Đăng ký, đăng nhập, quản lý tài khoản
- 🛒 Xem danh sách sản phẩm với bộ lọc đa dạng (danh mục, giá, tìm kiếm)
- 📦 Chi tiết sản phẩm với nhiều biến thể (size, màu sắc)
- 🛍️ Giỏ hàng với cập nhật số lượng real-time
- ❤️ Danh sách yêu thích
- 📝 Đặt hàng và theo dõi trạng thái đơn hàng
- 👤 Quản lý thông tin cá nhân, đổi mật khẩu
- 📍 Thanh toán VNPAY
- 💬 Chat real-time giữa người dùng và admin

### 2. Quản trị viên
- 📊 Dashboard với biểu đồ thống kê (doanh thu, đơn hàng, trạng thái)
- 📈 Xuất báo cáo PDF và Excel
- 👥 Quản lý người dùng (thêm, sửa, xóa, phân quyền)
- 🏷️ Quản lý danh mục sản phẩm
- 📦 Quản lý sản phẩm và biến thể
- 🚚 Quản lý đơn hàng và cập nhật trạng thái
- 🔒 Phân quyền Admin/User

## 3. Công nghệ sử dụng

### Frontend
- **React 19** - UI Library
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

## 4. Cài đặt

1. Clone hoặc tải dự án này về máy cá nhân. Mở dự án trong Visual Studio ở thư mục Backend.
2. Điều chỉnh lại thông tin : Chuỗi ConnecString, JwtSettingsKey và mã HashSecret.
3. Nhấp chuột phải vào project WebAPIs trong cửa sổ Solution Explorer. Chọn "Set as Startup Project".
4. Vào menu Tools -> NuGet Package Manager -> Package Manager Console. Ở góc trên của cửa sổ Console, mục Default project, trỏ xuống và chọn Infrastructure. Gõ lệnh sau: Update-Database và nhấn Enter
5. Chạy dự án bằng nút Run của IDE để khởi chạy phần xử lý Backend.
6. Mở dự án ở Visual Studio Code, sau đó mở CMD và gõ lệnh sau để khởi chạy phần xử lý Frontend.
```bash
cd frontend
npm install
npm run dev
```
7. Truy cập theo địa chỉ mà màn hình CMD chỉ dẫn để bắt đầu sử dụng ứng dụng.

## 5. Thông tin đăng nhập
| Username | Password | Role |
|---|---|---|
| admin | 12345| Admin |
| user1 | 12345 | User |

## 6. Các endpoint chính:

### Authentication
- `POST /api/Auth/Login` - Đăng nhập
- `POST /api/Auth/Register` - Đăng ký
- `POST /api/Auth/change-password` - Đổi mật khẩu

### Products
- `GET /api/v1/SanPham` - Lấy danh sách sản phẩm
- `GET /api/v1/SanPham/{id}` - Chi tiết sản phẩm
- `POST /api/v1/SanPham` - Tạo sản phẩm (Admin)
- `PUT /api/v1/SanPham/{id}` - Cập nhật sản phẩm (Admin)
- `DELETE /api/v1/SanPham/{id}` - Xóa sản phẩm (Admin)

### Categories
- `GET /api/v1/DanhMuc` - Lấy danh sách danh mục
- `POST /api/v1/DanhMuc` - Tạo danh mục (Admin)

### Cart
- `GET /api/v1/GioHang/my-cart` - Lấy giỏ hàng
- `POST /api/v1/GioHang/add` - Thêm vào giỏ
- `PUT /api/v1/GioHang/{id}` - Cập nhật số lượng
- `DELETE /api/v1/GioHang/{id}` - Xóa khỏi giỏ

### Orders
- `GET /api/v1/DonHang` - Lấy danh sách đơn hàng
- `POST /api/v1/DonHang` - Tạo đơn hàng
- `PUT /api/v1/DonHang/{id}/status` - Cập nhật trạng thái (Admin)

### Users (Admin only)
- `GET /api/v1/NguoiDung` - Lấy danh sách người dùng
- `POST /api/v1/NguoiDung` - Tạo người dùng
- `PUT /api/v1/NguoiDung/{id}` - Cập nhật người dùng
- `DELETE /api/v1/NguoiDung/{id}` - Xóa người dùng

## 7. Cấu trúc dự án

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
## 8. Giao diện sản phẩm
### 8.1 Giao diện cho khách hàng
#### Giao diện màn hình trang chủ
<img width="1903" height="872" alt="image" src="https://github.com/user-attachments/assets/418f00bf-71f2-4cfb-a7a4-6d71d78534d7" />

#### Giao diện màn hình danh sách sản phẩm
<img width="1902" height="869" alt="image" src="https://github.com/user-attachments/assets/e4cadcd7-5bda-43ed-9f84-1d716e5cea59" />

#### Giao diện màn hình chi tiết sản phẩm
<img width="1903" height="871" alt="image" src="https://github.com/user-attachments/assets/4c9e9084-4f27-47eb-957b-17a6238dc014" />

#### Giao diện màn hình đăng ký, đăng nhập
<img width="1919" height="867" alt="image" src="https://github.com/user-attachments/assets/19876eb1-a4cb-4ab1-bdec-83ddf1c77c5f" />
<img width="1918" height="866" alt="image" src="https://github.com/user-attachments/assets/ae0f7ed8-384f-442b-91f8-95f80def7d8c" />

#### Giao diện màn hình giỏ hàng
<img width="1899" height="873" alt="image" src="https://github.com/user-attachments/assets/bc6b9255-430f-472f-a7e9-4c7964365ca5" />

#### Giao diện màn hình thanh toán 
<img width="1900" height="870" alt="image" src="https://github.com/user-attachments/assets/90a9729d-ecf4-44ad-af95-b6c020ffffe0" />

#### Sản phẩm yêu thích
<img width="1896" height="868" alt="image" src="https://github.com/user-attachments/assets/8994344e-7c94-4ae9-a2e1-677df345a035" />

## 8.2 Giao diện người quản trị
#### Giao diện Dashboard
<img width="1902" height="865" alt="image" src="https://github.com/user-attachments/assets/2eb6b47e-3d1d-4ab9-87e9-2c87cd8997dd" />

#### Giao diên quản lý danh mục 
<img width="1919" height="867" alt="image" src="https://github.com/user-attachments/assets/aafbd4ab-64e0-4e2a-83c0-7b608e3bef67" />

#### Giao diện quản lý sản phẩm
<img width="1899" height="871" alt="image" src="https://github.com/user-attachments/assets/fdbaca93-ed32-4241-b4e4-23c74f74a007" />

#### Giao diện quản lý biến thể
<img width="1900" height="870" alt="image" src="https://github.com/user-attachments/assets/8a011b26-5b7d-424d-b25f-d700ed40b71d" />

#### Giao diện quản lý đơn hàng
<img width="1900" height="868" alt="image" src="https://github.com/user-attachments/assets/15eb0825-99ad-4970-bd29-288947b185e7" />

#### Giao diện quản lý người dùng
<img width="1899" height="870" alt="image" src="https://github.com/user-attachments/assets/6d3265d6-1e1a-4da3-87a0-5a061ddbcadb" />

#### Giao diện chat 
<img width="1902" height="867" alt="image" src="https://github.com/user-attachments/assets/a937d47c-6aba-4384-8383-561d167298be" />










