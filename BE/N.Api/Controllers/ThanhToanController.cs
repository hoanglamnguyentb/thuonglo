using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using N.Api.Dto;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Core.Mapper;
using N.Service.ThanhToanService;
using N.Service.ThanhToanService.Dto;
using N.Service.ThanhToanService.Request;

namespace N.Controllers
{
    [Route("api/[controller]")]
    public class ThanhToanController : HinetController
    {
        private readonly IThanhToanService _ThanhToanService;
        private readonly IMapper _mapper;
        private readonly ILogger<ThanhToanController> _logger;

        public ThanhToanController(
            IThanhToanService ThanhToanService,
            IMapper mapper,
            ILogger<ThanhToanController> logger)
        {
            _ThanhToanService = ThanhToanService;
            _mapper = mapper;
            _logger = logger;
        }

        // =================== GET LIST ===================
        [HttpPost("GetList")]
        [AllowAnonymous]
        public async Task<DataResponse<PagedList<ThanhToanDto>>> GetList(
            [FromBody] ThanhToanSearchRequest search)
        {
            try
            {
                var result = await _ThanhToanService.GetList(search);
                return DataResponse<PagedList<ThanhToanDto>>
                    .Success(result, "Lấy danh sách tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetList ThanhToan error");
                return DataResponse<PagedList<ThanhToanDto>>
                    .False("Lỗi lấy danh sách tài khoản", new[] { ex.Message });
            }
        }

        // =================== GET DETAIL ===================
        [HttpGet("GetDetail/{id}")]
        public async Task<DataResponse<ThanhToanDto>> GetDetail(Guid id)
        {
            try
            {
                var ThanhToan = await _ThanhToanService.GetDetail(id);
                if (ThanhToan == null)
                    return DataResponse<ThanhToanDto>.False("Không tìm thấy tài khoản");

                return DataResponse<ThanhToanDto>
                    .Success(ThanhToan, "Lấy chi tiết tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetDetail ThanhToan error");
                return DataResponse<ThanhToanDto>
                    .False("Lỗi lấy tài khoản", new[] { ex.Message });
            }
        }

        // =================== CREATE ===================
        [HttpPost("Create")]
        public async Task<DataResponse<ThanhToanDto>> Create(
            [FromBody] UpsertThanhToanRequest request)
        {
            try
            {
                var entity = _mapper.Map<UpsertThanhToanRequest, ThanhToan>(request);

                await _ThanhToanService.CreateAsync(entity);

                var dto = _mapper.Map<ThanhToan, ThanhToanDto>(entity);

                return DataResponse<ThanhToanDto>
                    .Success(dto, "Tạo tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Create ThanhToan error");
                return DataResponse<ThanhToanDto>
                    .False("Lỗi tạo tài khoản", new[] { ex.Message });
            }
        }

        // =================== UPDATE ===================
        [HttpPut("Update/{id}")]
        public async Task<DataResponse<ThanhToanDto>> Update(
            Guid id,
            [FromBody] UpsertThanhToanRequest request)
        {
            try
            {
                var entity = await _ThanhToanService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<ThanhToanDto>.False("Không tìm thấy tài khoản");

                entity = _mapper.Map(request, entity);

                await _ThanhToanService.UpdateAsync(entity);

                var dto = _mapper.Map<ThanhToan, ThanhToanDto>(entity);

                return DataResponse<ThanhToanDto>
                    .Success(dto, "Cập nhật tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Update ThanhToan error");
                return DataResponse<ThanhToanDto>
                    .False("Lỗi cập nhật tài khoản", new[] { ex.Message });
            }
        }

        // =================== DELETE ===================
        [HttpDelete("Delete/{id}")]
        public async Task<DataResponse<bool>> Delete(Guid id)
        {
            try
            {
                var entity = await _ThanhToanService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<bool>.False("Không tìm thấy tài khoản");

                await _ThanhToanService.DeleteAsync(entity);

                return DataResponse<bool>
                    .Success(true, "Xóa tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Delete ThanhToan error");
                return DataResponse<bool>
                    .False("Lỗi xóa tài khoản", new[] { ex.Message });
            }
        }
    }
}