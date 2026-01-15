using Domain.Entities;
using Domain.Interfaces;
using Infrastructure.DataAccess;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Infrastructure.Repositories
{
    public class SanPhamChiTietRepository : GenericRepository<SanPhamChiTiet>, ISanPhamChiTietRepository
    {
        public SanPhamChiTietRepository(AppDbContext context) : base(context)
        {
        }

        public async Task<SanPhamChiTiet?> GetChiTietWithSanPhamAsync(int sanPhamChiTietId)
        {
            return await _dbSet
                .Include(c => c.SanPham)
                    .ThenInclude(s => s.DanhMuc)
                .FirstOrDefaultAsync(c => c.SanPhamChiTietId == sanPhamChiTietId);
        }

        public async Task<IEnumerable<SanPhamChiTiet>> GetChiTietsBySanPhamAsync(int sanPhamId)
        {
            return await _dbSet
                .Where(c => c.SanPhamId == sanPhamId)
                .ToListAsync();
        }

        public async Task<SanPhamChiTiet?> GetBySizeAndMauSacAsync(int sanPhamId, string size, string mauSac)
        {
            return await _dbSet
                .FirstOrDefaultAsync(c => c.SanPhamId == sanPhamId 
                    && c.Size == size 
                    && c.MauSac == mauSac);
        }

        public async Task<IEnumerable<SanPhamChiTiet>> GetAvailableChiTietsAsync(int sanPhamId)
        {
            return await _dbSet
                .Where(c => c.SanPhamId == sanPhamId && c.SoLuongTon > 0)
                .ToListAsync();
        }

        public async Task<bool> UpdateSoLuongTonAsync(int sanPhamChiTietId, int soLuong)
        {
            var chiTiet = await _dbSet.FindAsync(sanPhamChiTietId);
            if (chiTiet == null)
                return false;

            chiTiet.SoLuongTon = soLuong;
            return true;
        }
    }
}
