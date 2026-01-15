using Application.DTOs.Requests;
using Application.DTOs.Responses;
using Application.Services.Interfaces;
using AutoMapper;
using Domain.Entities;
using Domain.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace Application.Services
{
    public class AuthService : IAuthService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly IConfiguration _configuration;

        public AuthService(IUnitOfWork unitOfWork, IMapper mapper, IConfiguration configuration)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _configuration = configuration;
        }

        public async Task<AuthResponse> LoginAsync(LoginRequest request)
        {
            // 1. Lấy thông tin User từ Database
            var nguoiDung = await _unitOfWork.NguoiDung.GetByTenDangNhapAsync(request.TenDangNhap);

            // 2. Kiểm tra User có tồn tại không
            if (nguoiDung == null)
            {
                return new AuthResponse
                {
                    Success = false,
                    Message = "Tên đăng nhập không tồn tại"
                };
            }

            // 3. Kiểm tra Mật khẩu (So sánh chuỗi đơn giản)
            if (nguoiDung.MatKhau != request.MatKhau)
            {
                return new AuthResponse
                {
                    Success = false,
                    Message = "Mật khẩu không đúng"
                };
            }

            // 4. Kiểm tra trạng thái hoạt động
            if (!nguoiDung.TrangThai)
            {
                return new AuthResponse
                {
                    Success = false,
                    Message = "Tài khoản đã bị khóa"
                };
            }

            // 5. Tạo Token
            var token = GenerateJwtToken(nguoiDung);
            var expiration = DateTime.UtcNow.AddMinutes(
                int.Parse(_configuration["JwtSettings:DurationInMinutes"]!));

            // --- XỬ LÝ GÁN TÊN VAI TRÒ THỦ CÔNG ---
            // Vì repository chưa include bảng VaiTro, nên ta tự check ID để lấy tên
            string tenVaiTro = "User"; // Mặc định là User/Customer
            if (nguoiDung.VaiTroId == 1)
            {
                tenVaiTro = "Admin";
            }
            // --------------------------------------

            // 6. Tạo kết quả trả về
            var response = new AuthResponse
            {
                Success = true,
                Message = "Đăng nhập thành công",
                Token = token,
                Expiration = expiration,

                // 👇 QUAN TRỌNG 1: Gán thủ công ID để Frontend nhận diện (Sửa lỗi nhận số 0)
                VaiTroId = nguoiDung.VaiTroId,

                // Map toàn bộ object User sang DTO
                NguoiDung = _mapper.Map<NguoiDungResponse>(nguoiDung)
            };

            // 👇 QUAN TRỌNG 2: Gán thủ công Tên Vai Trò để hiển thị đẹp
            if (response.NguoiDung != null)
            {
                response.NguoiDung.VaiTroTen = tenVaiTro;
            }

            return response;
        }

        public async Task<AuthResponse> RegisterAsync(RegisterRequest request)
        {
            // Check username trùng
            var existingUser = await _unitOfWork.NguoiDung.GetByTenDangNhapAsync(request.TenDangNhap);
            if (existingUser != null)
            {
                return new AuthResponse
                {
                    Success = false,
                    Message = "Tên đăng nhập đã tồn tại"
                };
            }

            // Check email trùng
            var existingEmail = await _unitOfWork.NguoiDung.GetByEmailAsync(request.Email);
            if (existingEmail != null)
            {
                return new AuthResponse
                {
                    Success = false,
                    Message = "Email đã được sử dụng"
                };
            }

            // Map request sang entity
            var nguoiDung = _mapper.Map<NguoiDung>(request);
            nguoiDung.NgayTao = DateTime.Now;
            nguoiDung.TrangThai = true;
            nguoiDung.VaiTroId = 2; // Mặc định đăng ký mới là Customer (User)

            // Lưu vào DB
            await _unitOfWork.NguoiDung.AddAsync(nguoiDung);
            await _unitOfWork.SaveChangesAsync();

            // Tạo token đăng nhập luôn cho tiện
            var token = GenerateJwtToken(nguoiDung);
            var expiration = DateTime.UtcNow.AddMinutes(
                int.Parse(_configuration["JwtSettings:DurationInMinutes"]!));

            var response = new AuthResponse
            {
                Success = true,
                Message = "Đăng ký thành công",
                Token = token,
                Expiration = expiration,

                // Gán ID thủ công
                VaiTroId = nguoiDung.VaiTroId,

                NguoiDung = _mapper.Map<NguoiDungResponse>(nguoiDung)
            };

            // Gán tên thủ công (Mới đăng ký thì chắc chắn là User rồi)
            if (response.NguoiDung != null)
            {
                response.NguoiDung.VaiTroTen = "User";
            }

            return response;
        }

        public async Task<ApiResponse<string>> ChangePasswordAsync(int userId, ChangePasswordRequest request)
        {
            // Lấy thông tin user
            var nguoiDung = await _unitOfWork.NguoiDung.GetByIdAsync(userId);
            if (nguoiDung == null)
            {
                return ApiResponse<string>.ErrorResponse("Người dùng không tồn tại");
            }

            // Kiểm tra mật khẩu hiện tại
            if (nguoiDung.MatKhau != request.CurrentPassword)
            {
                return ApiResponse<string>.ErrorResponse("Mật khẩu hiện tại không đúng");
            }

            // Kiểm tra mật khẩu mới không trùng mật khẩu cũ
            if (request.CurrentPassword == request.NewPassword)
            {
                return ApiResponse<string>.ErrorResponse("Mật khẩu mới phải khác mật khẩu hiện tại");
            }

            // Cập nhật mật khẩu mới
            nguoiDung.MatKhau = request.NewPassword;
            _unitOfWork.NguoiDung.Update(nguoiDung);
            await _unitOfWork.SaveChangesAsync();

            return ApiResponse<string>.SuccessResponse("", "Đổi mật khẩu thành công");
        }

        private string GenerateJwtToken(NguoiDung nguoiDung)
        {
            var jwtSettings = _configuration.GetSection("JwtSettings");
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings["Key"]!));
            var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            // Xác định tên Role để nhét vào Token
            var roleName = nguoiDung.VaiTroId == 1 ? "Admin" : "Customer";

            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, nguoiDung.NguoiDungId.ToString()),
                new Claim(ClaimTypes.Name, nguoiDung.TenDangNhap),
                new Claim(ClaimTypes.Email, nguoiDung.Email ?? string.Empty),
                new Claim(ClaimTypes.Role, roleName) // Lưu role vào token luôn
            };

            var token = new JwtSecurityToken(
                issuer: jwtSettings["Issuer"],
                audience: jwtSettings["Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(int.Parse(jwtSettings["DurationInMinutes"]!)),
                signingCredentials: credentials
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}