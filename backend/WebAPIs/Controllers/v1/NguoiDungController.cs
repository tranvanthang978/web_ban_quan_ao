using Application.DTOs.Requests;
using Application.DTOs.Responses;
using Application.Services.Interfaces;
using AutoMapper;
using Domain.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace WebAPIs.Controllers.v1
{
    [ApiController]
    [Route("api/v1/[controller]")]
    [Authorize(Roles = "Admin")]
    public class NguoiDungController : ControllerBase
    {
        private readonly INguoiDungService _nguoiDungService;
        private readonly IMapper _mapper;

        public NguoiDungController(INguoiDungService nguoiDungService, IMapper mapper)
        {
            _nguoiDungService = nguoiDungService;
            _mapper = mapper;
        }

        [HttpGet]
        [ProducesResponseType(typeof(ApiResponse<IEnumerable<NguoiDungResponse>>), StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAll()
        {
            var nguoiDungs = await _nguoiDungService.GetAllAsync();
            var response = _mapper.Map<IEnumerable<NguoiDungResponse>>(nguoiDungs);
            return Ok(ApiResponse<IEnumerable<NguoiDungResponse>>.SuccessResponse(response));
        }

        [HttpGet("paged")]
        [ProducesResponseType(typeof(ApiResponse<PagedResponse<NguoiDungResponse>>), StatusCodes.Status200OK)]
        public async Task<IActionResult> GetPaged([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 10)
        {
            var (items, totalCount) = await _nguoiDungService.GetPagedAsync(pageNumber, pageSize);
            var response = new PagedResponse<NguoiDungResponse>
            {
                Items = _mapper.Map<IEnumerable<NguoiDungResponse>>(items),
                TotalCount = totalCount,
                PageNumber = pageNumber,
                PageSize = pageSize
            };
            return Ok(ApiResponse<PagedResponse<NguoiDungResponse>>.SuccessResponse(response));
        }

        [HttpGet("{id}")]
        [ProducesResponseType(typeof(ApiResponse<NguoiDungResponse>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<NguoiDungResponse>), StatusCodes.Status404NotFound)]
        public async Task<IActionResult> GetById(int id)
        {
            var nguoiDung = await _nguoiDungService.GetNguoiDungWithVaiTroAsync(id);
            if (nguoiDung == null)
            {
                return NotFound(ApiResponse<NguoiDungResponse>.ErrorResponse("Không tìm thấy người dùng"));
            }
            var response = _mapper.Map<NguoiDungResponse>(nguoiDung);
            return Ok(ApiResponse<NguoiDungResponse>.SuccessResponse(response));
        }

        [HttpGet("vaitro/{vaiTroId}")]
        [ProducesResponseType(typeof(ApiResponse<IEnumerable<NguoiDungResponse>>), StatusCodes.Status200OK)]
        public async Task<IActionResult> GetByVaiTro(int vaiTroId)
        {
            var nguoiDungs = await _nguoiDungService.GetNguoiDungsByVaiTroAsync(vaiTroId);
            var response = _mapper.Map<IEnumerable<NguoiDungResponse>>(nguoiDungs);
            return Ok(ApiResponse<IEnumerable<NguoiDungResponse>>.SuccessResponse(response));
        }

        [HttpPut("{id}")]
        [ProducesResponseType(typeof(ApiResponse<NguoiDungResponse>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<NguoiDungResponse>), StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateNguoiDungRequest request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ApiResponse<NguoiDungResponse>.ErrorResponse("Dữ liệu không hợp lệ"));
            }

            var nguoiDung = _mapper.Map<NguoiDung>(request);
            var updated = await _nguoiDungService.UpdateAsync(id, nguoiDung);

            if (updated == null)
            {
                return NotFound(ApiResponse<NguoiDungResponse>.ErrorResponse("Không tìm thấy người dùng"));
            }

            var response = _mapper.Map<NguoiDungResponse>(updated);
            return Ok(ApiResponse<NguoiDungResponse>.SuccessResponse(response, "Cập nhật người dùng thành công"));
        }

        [HttpPatch("{id}/status")]
        [ProducesResponseType(typeof(ApiResponse<bool>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<bool>), StatusCodes.Status404NotFound)]
        public async Task<IActionResult> UpdateStatus(int id, [FromQuery] bool trangThai)
        {
            var result = await _nguoiDungService.UpdateTrangThaiAsync(id, trangThai);
            if (!result)
            {
                return NotFound(ApiResponse<bool>.ErrorResponse("Không tìm thấy người dùng"));
            }
            return Ok(ApiResponse<bool>.SuccessResponse(true, "Cập nhật trạng thái thành công"));
        }

        [HttpPatch("{id}/role")]
        [ProducesResponseType(typeof(ApiResponse<bool>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<bool>), StatusCodes.Status404NotFound)]
        public async Task<IActionResult> UpdateRole(int id, [FromQuery] int vaiTroId)
        {
            var result = await _nguoiDungService.UpdateVaiTroAsync(id, vaiTroId);
            if (!result)
            {
                return NotFound(ApiResponse<bool>.ErrorResponse("Không tìm thấy người dùng"));
            }
            return Ok(ApiResponse<bool>.SuccessResponse(true, "Cập nhật vai trò thành công"));
        }

        [HttpDelete("{id}")]
        [ProducesResponseType(typeof(ApiResponse<bool>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<bool>), StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _nguoiDungService.DeleteAsync(id);
            if (!result)
            {
                return NotFound(ApiResponse<bool>.ErrorResponse("Không tìm thấy người dùng"));
            }
            return Ok(ApiResponse<bool>.SuccessResponse(true, "Xóa người dùng thành công"));
        }
    }
}
