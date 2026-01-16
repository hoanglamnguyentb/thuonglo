using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using N.Api.Dto;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Core.Mapper;
using N.Service.GiaTriThuocTinhService;
using N.Service.GiaTriThuocTinhService.Dto;
using N.Service.GiaTriThuocTinhService.Request;

namespace N.Controllers
{
    [Route("api/[controller]")]
    public class GiaTriThuocTinhController : HinetController
    {
        private readonly IGiaTriThuocTinhService _GiaTriThuocTinhService;
        private readonly IMapper _mapper;
        private readonly ILogger<GiaTriThuocTinhController> _logger;

        public GiaTriThuocTinhController(
            IGiaTriThuocTinhService GiaTriThuocTinhService,
            IMapper mapper,
            ILogger<GiaTriThuocTinhController> logger)
        {
            _GiaTriThuocTinhService = GiaTriThuocTinhService;
            _mapper = mapper;
            _logger = logger;
        }

        // =================== GET LIST ===================
        [HttpPost("GetList")]
        [AllowAnonymous]
        public async Task<DataResponse<PagedList<GiaTriThuocTinhDto>>> GetList(
            [FromBody] GiaTriThuocTinhSearchRequest search)
        {
            try
            {
                var result = await _GiaTriThuocTinhService.GetList(search);
                return DataResponse<PagedList<GiaTriThuocTinhDto>>
                    .Success(result, "Lấy danh sách tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetList GiaTriThuocTinh error");
                return DataResponse<PagedList<GiaTriThuocTinhDto>>
                    .False("Lỗi lấy danh sách tài khoản", new[] { ex.Message });
            }
        }

        // =================== GET DETAIL ===================
        [HttpGet("GetDetail/{id}")]
        public async Task<DataResponse<GiaTriThuocTinhDto>> GetDetail(Guid id)
        {
            try
            {
                var GiaTriThuocTinh = await _GiaTriThuocTinhService.GetDetail(id);
                if (GiaTriThuocTinh == null)
                    return DataResponse<GiaTriThuocTinhDto>.False("Không tìm thấy tài khoản");

                return DataResponse<GiaTriThuocTinhDto>
                    .Success(GiaTriThuocTinh, "Lấy chi tiết tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetDetail GiaTriThuocTinh error");
                return DataResponse<GiaTriThuocTinhDto>
                    .False("Lỗi lấy tài khoản", new[] { ex.Message });
            }
        }

        // =================== CREATE ===================
        [HttpPost("Create")]
        public async Task<DataResponse<GiaTriThuocTinhDto>> Create(
            [FromBody] UpsertGiaTriThuocTinhRequest request)
        {
            try
            {
                var entity = _mapper.Map<UpsertGiaTriThuocTinhRequest, GiaTriThuocTinh>(request);

                await _GiaTriThuocTinhService.CreateAsync(entity);

                var dto = _mapper.Map<GiaTriThuocTinh, GiaTriThuocTinhDto>(entity);

                return DataResponse<GiaTriThuocTinhDto>
                    .Success(dto, "Tạo tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Create GiaTriThuocTinh error");
                return DataResponse<GiaTriThuocTinhDto>
                    .False("Lỗi tạo tài khoản", new[] { ex.Message });
            }
        }

        // =================== UPDATE ===================
        [HttpPut("Update/{id}")]
        public async Task<DataResponse<GiaTriThuocTinhDto>> Update(
            Guid id,
            [FromBody] UpsertGiaTriThuocTinhRequest request)
        {
            try
            {
                var entity = await _GiaTriThuocTinhService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<GiaTriThuocTinhDto>.False("Không tìm thấy tài khoản");

                entity = _mapper.Map(request, entity);

                await _GiaTriThuocTinhService.UpdateAsync(entity);

                var dto = _mapper.Map<GiaTriThuocTinh, GiaTriThuocTinhDto>(entity);

                return DataResponse<GiaTriThuocTinhDto>
                    .Success(dto, "Cập nhật tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Update GiaTriThuocTinh error");
                return DataResponse<GiaTriThuocTinhDto>
                    .False("Lỗi cập nhật tài khoản", new[] { ex.Message });
            }
        }

        // =================== DELETE ===================
        [HttpDelete("Delete/{id}")]
        public async Task<DataResponse<bool>> Delete(Guid id)
        {
            try
            {
                var entity = await _GiaTriThuocTinhService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<bool>.False("Không tìm thấy tài khoản");

                await _GiaTriThuocTinhService.DeleteAsync(entity);

                return DataResponse<bool>
                    .Success(true, "Xóa tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Delete GiaTriThuocTinh error");
                return DataResponse<bool>
                    .False("Lỗi xóa tài khoản", new[] { ex.Message });
            }
        }
    }
}