using Application.Services.Interfaces;
using Domain.Entities;
using Domain.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.Services
{
    public class GioHangService : IGioHangService
    {
        private readonly IUnitOfWork _unitOfWork;

        public GioHangService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<GioHang?> GetByIdAsync(int id)
        {
            return await _unitOfWork.GioHang.GetByIdAsync(id);
        }

        public async Task<GioHang?> GetGioHangByNguoiDungAsync(int nguoiDungId)
        {
            return await _unitOfWork.GioHang.GetGioHangByNguoiDungAsync(nguoiDungId);
        }

        public async Task<GioHang?> GetGioHangWithChiTietsAsync(int gioHangId)
        {
            return await _unitOfWork.GioHang.GetGioHangWithChiTietsAsync(gioHangId);
        }

        public async Task<GioHang?> GetGioHangFullInfoAsync(int nguoiDungId)
        {
            return await _unitOfWork.GioHang.GetGioHangFullInfoAsync(nguoiDungId);
        }

        public async Task<GioHang> CreateAsync(int nguoiDungId)
        {
            var gioHang = new GioHang
            {
                NguoiDungId = nguoiDungId,
                NgayTao = DateTime.Now
            };

            await _unitOfWork.GioHang.AddAsync(gioHang);
            await _unitOfWork.SaveChangesAsync();
            return gioHang;
        }

        public async Task<GioHang?> GetOrCreateGioHangAsync(int nguoiDungId)
        {
            var gioHang = await _unitOfWork.GioHang.GetGioHangByNguoiDungAsync(nguoiDungId);
            if (gioHang == null)
            {
                gioHang = await CreateAsync(nguoiDungId);
            }
            return gioHang;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var gioHang = await _unitOfWork.GioHang.GetByIdAsync(id);
            if (gioHang == null)
                return false;

            _unitOfWork.GioHang.Remove(gioHang);
            await _unitOfWork.SaveChangesAsync();
            return true;
        }

        public async Task<bool> ClearGioHangAsync(int nguoiDungId)
        {
            var gioHang = await _unitOfWork.GioHang.GetGioHangByNguoiDungAsync(nguoiDungId);
            if (gioHang == null)
                return false;

            await _unitOfWork.GioHangChiTiet.RemoveAllByGioHangAsync(gioHang.GioHangId);
            await _unitOfWork.SaveChangesAsync();
            return true;
        }
    }
}
