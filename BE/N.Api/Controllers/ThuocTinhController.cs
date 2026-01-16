using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using N.Api.Dto;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Core.Mapper;
using N.Service.ThuocTinhService;
using N.Service.ThuocTinhService.Dto;
using N.Service.ThuocTinhService.Request;

namespace N.Controllers
{
    [Route("api/[controller]")]
    public class ThuocTinhController : HinetController
    {
        private readonly IThuocTinhService _ThuocTinhService;
        private readonly IMapper _mapper;
        private readonly ILogger<ThuocTinhController> _logger;

        public ThuocTinhController(
            IThuocTinhService ThuocTinhService,
            IMapper mapper,
            ILogger<ThuocTinhController> logger)
        {
            _ThuocTinhService = ThuocTinhService;
            _mapper = mapper;
            _logger = logger;
        }

        // =================== GET LIST ===================
        [HttpPost("GetList")]
        [AllowAnonymous]
        public async Task<DataResponse<PagedList<ThuocTinhDto>>> GetList(
            [FromBody] ThuocTinhSearchRequest search)
        {
            try
            {
                var result = await _ThuocTinhService.GetList(search);
                return DataResponse<PagedList<ThuocTinhDto>>
                    .Success(result, "Lấy danh sách tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetList ThuocTinh error");
                return DataResponse<PagedList<ThuocTinhDto>>
                    .False("Lỗi lấy danh sách tài khoản", new[] { ex.Message });
            }
        }

        // =================== GET DETAIL ===================
        [HttpGet("GetDetail/{id}")]
        public async Task<DataResponse<ThuocTinhDto>> GetDetail(Guid id)
        {
            try
            {
                var ThuocTinh = await _ThuocTinhService.GetDetail(id);
                if (ThuocTinh == null)
                    return DataResponse<ThuocTinhDto>.False("Không tìm thấy tài khoản");

                return DataResponse<ThuocTinhDto>
                    .Success(ThuocTinh, "Lấy chi tiết tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetDetail ThuocTinh error");
                return DataResponse<ThuocTinhDto>
                    .False("Lỗi lấy tài khoản", new[] { ex.Message });
            }
        }

        // =================== CREATE ===================
        [HttpPost("Create")]
        public async Task<DataResponse<ThuocTinhDto>> Create(
            [FromBody] UpsertThuocTinhRequest request)
        {
            try
            {
                var entity = _mapper.Map<UpsertThuocTinhRequest, ThuocTinh>(request);

                await _ThuocTinhService.CreateAsync(entity);

                var dto = _mapper.Map<ThuocTinh, ThuocTinhDto>(entity);

                return DataResponse<ThuocTinhDto>
                    .Success(dto, "Tạo tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Create ThuocTinh error");
                return DataResponse<ThuocTinhDto>
                    .False("Lỗi tạo tài khoản", new[] { ex.Message });
            }
        }

        // =================== UPDATE ===================
        [HttpPut("Update/{id}")]
        public async Task<DataResponse<ThuocTinhDto>> Update(
            Guid id,
            [FromBody] UpsertThuocTinhRequest request)
        {
            try
            {
                var entity = await _ThuocTinhService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<ThuocTinhDto>.False("Không tìm thấy tài khoản");

                entity = _mapper.Map(request, entity);

                await _ThuocTinhService.UpdateAsync(entity);

                var dto = _mapper.Map<ThuocTinh, ThuocTinhDto>(entity);

                return DataResponse<ThuocTinhDto>
                    .Success(dto, "Cập nhật tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Update ThuocTinh error");
                return DataResponse<ThuocTinhDto>
                    .False("Lỗi cập nhật tài khoản", new[] { ex.Message });
            }
        }

        // =================== DELETE ===================
        [HttpDelete("Delete/{id}")]
        public async Task<DataResponse<bool>> Delete(Guid id)
        {
            try
            {
                var entity = await _ThuocTinhService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<bool>.False("Không tìm thấy tài khoản");

                await _ThuocTinhService.DeleteAsync(entity);

                return DataResponse<bool>
                    .Success(true, "Xóa tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Delete ThuocTinh error");
                return DataResponse<bool>
                    .False("Lỗi xóa tài khoản", new[] { ex.Message });
            }
        }
    }
}