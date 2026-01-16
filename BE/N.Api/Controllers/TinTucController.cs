using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using N.Api.Dto;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Constant;
using N.Service.Core.Mapper;
using N.Service.MediaService;
using N.Service.TinTucService;
using N.Service.TinTucService.Dto;
using N.Service.TinTucService.Request;

namespace N.Controllers
{
    [Route("api/[controller]")]
    public class TinTucController : HinetController
    {
        private readonly ITinTucService _TinTucService;
        private readonly IMapper _mapper;
        private readonly ILogger<TinTucController> _logger;
        private readonly IMediaService _mediaService;

        public TinTucController(
            ITinTucService TinTucService,
            IMapper mapper,
            ILogger<TinTucController> logger,
            IMediaService mediaService)
        {
            _TinTucService = TinTucService;
            _mapper = mapper;
            _logger = logger;
            _mediaService = mediaService;
        }

        // =================== GET LIST ===================
        [HttpPost("GetList")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<PagedList<TinTucDto>>> GetList(
            [FromBody] TinTucSearchRequest search)
        {
            try
            {
                var result = await _TinTucService.GetList(search);
                return DataResponse<PagedList<TinTucDto>>
                    .Success(result, "Lấy danh sách tin tức thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetList TinTuc error");
                return DataResponse<PagedList<TinTucDto>>
                    .False("Lỗi lấy danh sách tin tức", new[] { ex.Message });
            }
        }

        // =================== GET LIST ===================
        [HttpPost("GetListPublish")]
        [AllowAnonymous]
        public async Task<DataResponse<PagedList<TinTucDto>>> GetListPublish(
            [FromBody] TinTucSearchRequest search)
        {
            try
            {
                search.TrangThai = TrangThaiTinTucConstant.Published;
                var result = await _TinTucService.GetList(search);
                return DataResponse<PagedList<TinTucDto>>
                    .Success(result, "Lấy danh sách tin tức thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetList TinTuc error");
                return DataResponse<PagedList<TinTucDto>>
                    .False("Lỗi lấy danh sách tin tức", new[] { ex.Message });
            }
        }

        [HttpGet("GetDetail/{id}")]
        public async Task<DataResponse<TinTucDto>> GetDetail(Guid id)
        {
            try
            {
                var TinTuc = await _TinTucService.GetDetail(id);
                if (TinTuc == null)
                    return DataResponse<TinTucDto>.False("Không tìm thấy tin tức");

                return DataResponse<TinTucDto>
                    .Success(TinTuc, "Lấy chi tiết tin tức thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetDetail TinTuc error");
                return DataResponse<TinTucDto>
                    .False("Lỗi lấy tin tức", new[] { ex.Message });
            }
        }

        // =================== GET DETAIL BY SLUG ===================
        [HttpGet("GetBySlug/{slug}")]
        [AllowAnonymous]
        public async Task<DataResponse<TinTucDto>> GetBySlug(string slug)
        {
            try
            {
                var TinTuc = await _TinTucService.GetDetailBySlug(slug);
                if (TinTuc == null)
                    return DataResponse<TinTucDto>.False("Không tìm thấy tin tức");

                return DataResponse<TinTucDto>
                    .Success(TinTuc, "Lấy chi tiết tin tức thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetDetail TinTuc error");
                return DataResponse<TinTucDto>
                    .False("Lỗi lấy tin tức", new[] { ex.Message });
            }
        }

        // =================== CREATE ===================
        [Authorize(Roles = "Admin")]
        [HttpPost("Create")]
        public async Task<DataResponse<TinTucDto>> Create(
            [FromBody] UpsertTinTucRequest request)
        {
            try
            {
                var entity = _mapper.Map<UpsertTinTucRequest, TinTuc>(request);

                await _TinTucService.CreateAsync(entity);

                if (request.Medias?.Any() == true)
                {
                    await _mediaService.SyncAsync(
                        entityType: "COVER",
                        entityId: entity.Id,
                        medias: request.Medias
                    );
                }

                var dto = _mapper.Map<TinTuc, TinTucDto>(entity);

                return DataResponse<TinTucDto>
                    .Success(dto, "Tạo tin tức thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Create TinTuc error");
                return DataResponse<TinTucDto>
                    .False("Lỗi tạo tin tức", new[] { ex.Message });
            }
        }

        // =================== UPDATE ===================
        [HttpPut("Update/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<TinTucDto>> Update(
            Guid id,
            [FromBody] UpsertTinTucRequest request)
        {
            try
            {
                var entity = await _TinTucService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<TinTucDto>.False("Không tìm thấy tin tức");

                entity = _mapper.Map(request, entity);

                await _TinTucService.UpdateAsync(entity);

                await _mediaService.SyncAsync(
                    entityId: entity.Id,
                    entityType: "COVER",
                    medias: request.Medias
                );

                var dto = _mapper.Map<TinTuc, TinTucDto>(entity);

                return DataResponse<TinTucDto>
                    .Success(dto, "Cập nhật tin tức thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Update TinTuc error");
                return DataResponse<TinTucDto>
                    .False("Lỗi cập nhật tin tức", new[] { ex.Message });
            }
        }

        // =================== DELETE ===================
        [HttpDelete("Delete/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<bool>> Delete(Guid id)
        {
            try
            {
                var entity = await _TinTucService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<bool>.False("Không tìm thấy tin tức");

                await _TinTucService.DeleteAsync(entity);

                return DataResponse<bool>
                    .Success(true, "Xóa tin tức thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Delete TinTuc error");
                return DataResponse<bool>
                    .False("Lỗi xóa tin tức", new[] { ex.Message });
            }
        }

        [HttpGet("GetRelated/{id}")]
        [AllowAnonymous]
        public async Task<DataResponse<List<TinTucDto>>> GetRelated(Guid id)
        {
            var tt = await _TinTucService.GetByIdAsync(id);
            var listTt = await _TinTucService.GetRelatedAsync(tt);
            return DataResponse<List<TinTucDto>>.Success(listTt);
        }
    }
}