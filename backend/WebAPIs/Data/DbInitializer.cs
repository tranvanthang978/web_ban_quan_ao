using Domain.Entities;
using Infrastructure.DataAccess;
using Microsoft.EntityFrameworkCore;

namespace WebAPIs.Data;

public static class DbInitializer
{
    public static async Task SeedDefaultAccountsAsync(IServiceProvider services)
    {
        using var scope = services.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();

        await context.Database.MigrateAsync();

        var adminRole = await context.VaiTro.FindAsync(1);
        if (adminRole == null)
        {
            await context.Database.ExecuteSqlRawAsync(
                "SET IDENTITY_INSERT [VaiTro] ON; " +
                "INSERT INTO [VaiTro] ([VaiTroId], [TenVaiTro], [MoTa]) VALUES (1, N'Admin', N'Quản trị viên'); " +
                "SET IDENTITY_INSERT [VaiTro] OFF;");
        }

        var userRole = await context.VaiTro.FindAsync(2);
        if (userRole == null)
        {
            await context.Database.ExecuteSqlRawAsync(
                "SET IDENTITY_INSERT [VaiTro] ON; " +
                "INSERT INTO [VaiTro] ([VaiTroId], [TenVaiTro], [MoTa]) VALUES (2, N'User', N'Người dùng'); " +
                "SET IDENTITY_INSERT [VaiTro] OFF;");
        }

        var admin = await context.NguoiDung.FirstOrDefaultAsync(x => x.TenDangNhap == "admin");
        if (admin == null)
        {
            admin = new NguoiDung
            {
                TenDangNhap = "admin",
                HoTen = "Administrator",
                Email = "admin@localhost",
                SoDienThoai = string.Empty,
                DiaChi = string.Empty,
                NgayTao = DateTime.Now
            };
            context.NguoiDung.Add(admin);
        }
        admin.MatKhau = "12345";
        admin.TrangThai = true;
        admin.VaiTroId = 1;

        var user = await context.NguoiDung.FirstOrDefaultAsync(x => x.TenDangNhap == "user");
        if (user == null)
        {
            user = new NguoiDung
            {
                TenDangNhap = "user",
                HoTen = "User",
                Email = "user@localhost",
                SoDienThoai = string.Empty,
                DiaChi = string.Empty,
                NgayTao = DateTime.Now
            };
            context.NguoiDung.Add(user);
        }
        user.MatKhau = "12345";
        user.TrangThai = true;
        user.VaiTroId = 2;

        await context.SaveChangesAsync();
    }
}
