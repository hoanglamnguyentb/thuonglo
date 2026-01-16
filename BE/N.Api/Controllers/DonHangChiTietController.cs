using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using N.Api.Dto;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Core.Mapper;
using N.Service.DonHangChiTietService;
using N.Service.DonHangChiTietService.Dto;
using N.Service.DonHangChiTietService.Request;

namespace N.Controllers
{
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class DonHangChiTietController : HinetController
    {
        private readonly IDonHangChiTietService _DonHangChiTietService;
        private readonly IMapper _mapper;
        private readonly ILogger<DonHangChiTietController> _logger;

        public DonHangChiTietController(
            IDonHangChiTietService DonHangChiTietService,
            IMapper mapper,
            ILogger<DonHangChiTietController> logger)
        {
            _DonHangChiTietService = DonHangChiTietService;
            _mapper = mapper;
            _logger = logger;
        }

        // =================== GET LIST ===================
        [HttpPost("GetList")]
        [AllowAnonymous]
        public async Task<DataResponse<PagedList<DonHangChiTietDto>>> GetList(
            [FromBody] DonHangChiTietSearchRequest search)
        {
            try
            {
                var result = await _DonHangChiTietService.GetList(search);
                return DataResponse<PagedList<DonHangChiTietDto>>
                    .Success(result, "Lấy danh sách tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetList DonHangChiTiet error");
                return DataResponse<PagedList<DonHangChiTietDto>>
                    .False("Lỗi lấy danh sách tài khoản", new[] { ex.Message });
            }
        }

        // =================== GET DETAIL ===================
        [HttpGet("GetDetail/{id}")]
        public async Task<DataResponse<DonHangChiTietDto>> GetDetail(Guid id)
        {
            try
            {
                var DonHangChiTiet = await _DonHangChiTietService.GetDetail(id);
                if (DonHangChiTiet == null)
                    return DataResponse<DonHangChiTietDto>.False("Không tìm thấy tài khoản");

                return DataResponse<DonHangChiTietDto>
                    .Success(DonHangChiTiet, "Lấy chi tiết tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetDetail DonHangChiTiet error");
                return DataResponse<DonHangChiTietDto>
                    .False("Lỗi lấy tài khoản", new[] { ex.Message });
            }
        }

        // =================== CREATE ===================
        [HttpPost("Create")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<DonHangChiTietDto>> Create(
            [FromBody] UpsertDonHangChiTietRequest request)
        {
            try
            {
                var entity = _mapper.Map<UpsertDonHangChiTietRequest, DonHangChiTiet>(request);

                await _DonHangChiTietService.CreateAsync(entity);

                var dto = _mapper.Map<DonHangChiTiet, DonHangChiTietDto>(entity);

                return DataResponse<DonHangChiTietDto>
                    .Success(dto, "Tạo tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Create DonHangChiTiet error");
                return DataResponse<DonHangChiTietDto>
                    .False("Lỗi tạo tài khoản", new[] { ex.Message });
            }
        }

        // =================== UPDATE ===================
        [HttpPut("Update/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<DonHangChiTietDto>> Update(
            Guid id,
            [FromBody] UpsertDonHangChiTietRequest request)
        {
            try
            {
                var entity = await _DonHangChiTietService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<DonHangChiTietDto>.False("Không tìm thấy tài khoản");

                entity = _mapper.Map(request, entity);

                await _DonHangChiTietService.UpdateAsync(entity);

                var dto = _mapper.Map<DonHangChiTiet, DonHangChiTietDto>(entity);

                return DataResponse<DonHangChiTietDto>
                    .Success(dto, "Cập nhật tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Update DonHangChiTiet error");
                return DataResponse<DonHangChiTietDto>
                    .False("Lỗi cập nhật tài khoản", new[] { ex.Message });
            }
        }

        // =================== DELETE ===================
        [HttpDelete("Delete/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<bool>> Delete(Guid id)
        {
            try
            {
                var entity = await _DonHangChiTietService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<bool>.False("Không tìm thấy tài khoản");

                await _DonHangChiTietService.DeleteAsync(entity);

                return DataResponse<bool>
                    .Success(true, "Xóa tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Delete DonHangChiTiet error");
                return DataResponse<bool>
                    .False("Lỗi xóa tài khoản", new[] { ex.Message });
            }
        }
    }
}