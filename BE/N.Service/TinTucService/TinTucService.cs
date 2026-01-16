using Microsoft.EntityFrameworkCore;
using N.Model;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Common.Service;
using N.Service.Constant;
using N.Service.Core.Mapper;
using N.Service.MediaService;
using N.Service.TinTucService.Dto;
using N.Service.TinTucService.Request;

namespace N.Service.TinTucService
{
    public interface ITinTucService : IService<TinTuc>
    {
        Task<PagedList<TinTucDto>> GetList(TinTucSearchRequest search);

        Task<TinTucDto?> GetDetail(Guid id);

        Task<TinTucDto?> GetDetailBySlug(string slug);

        Task<List<TinTucDto>> GetRelatedAsync(TinTuc tinTuc);
    }

    public class TinTucService : Service<TinTuc>, ITinTucService
    {
        private readonly IMapper _mapper;
        private readonly IMediaService _mediaService;

        public TinTucService(AppDbContext context, IMapper mapper, IMediaService mediaService) : base(context)
        {
            _mapper = mapper;
            _mediaService = mediaService;
        }

        public async Task<PagedList<TinTucDto>> GetList(TinTucSearchRequest search)
        {
            var query = GetQueryable()
                  .Where(x => !x.IsDeleted);

            if (!string.IsNullOrWhiteSpace(search.SearchText))
            {
                query = query.Where(x =>
                    x.TieuDe!.Contains(search.SearchText) ||
                    x.Slug!.Contains(search.SearchText)
                );
            }

            if (!string.IsNullOrWhiteSpace(search.TrangThai))
            {
                query = query.Where(x => x.TrangThai == search.TrangThai);
            }

            if (!string.IsNullOrWhiteSpace(search.LoaiTinTuc))
            {
                query = query.Where(x => x.LoaiTinTuc == search.LoaiTinTuc);
            }

            var totalCount = await query.CountAsync();

            var items = await (
                from t in query
                join m in _mediaService.GetQueryable()
                    on t.Id equals m.EntityId into tm
                orderby t.CreatedDate descending
                select new TinTucDto
                {
                    Id = t.Id,
                    Slug = t.Slug,
                    TieuDe = t.TieuDe,
                    NoiDung = t.NoiDung,
                    TacGia = t.TacGia,
                    TrangThai = t.TrangThai,
                    ThoiGianXuatBan = t.ThoiGianXuatBan,
                    GameId = t.GameId,
                    CreatedDate = t.CreatedDate,
                    CreatedBy = t.CreatedBy,
                    IsDeleted = t.IsDeleted,
                    LoaiTinTuc = t.LoaiTinTuc,

                    // 🔹 Media
                    Medias = tm.ToList()
                }
            )
            .Skip((search.PageIndex - 1) * search.PageSize)
            .Take(search.PageSize)
            .ToListAsync();

            return new PagedList<TinTucDto>(
                items,
                search.PageIndex,
                search.PageSize,
                totalCount
            );
        }

        public async Task<TinTucDto?> GetDetail(Guid id)
        {
            var TinTuc = await GetByIdAsync(id);
            return TinTuc != null ? _mapper.Map<TinTuc, TinTucDto>(TinTuc) : null;
        }

        public async Task<TinTucDto?> GetDetailBySlug(string slug)
        {
            var query = GetQueryable()
                  .Where(x => !x.IsDeleted && x.Slug == slug);

            var item = await (
                from t in query
                join m in _mediaService.GetQueryable()
                    on t.Id equals m.EntityId into tm
                orderby t.CreatedDate descending
                select new TinTucDto
                {
                    Id = t.Id,
                    Slug = t.Slug,
                    TieuDe = t.TieuDe,
                    NoiDung = t.NoiDung,
                    TacGia = t.TacGia,
                    TrangThai = t.TrangThai,
                    ThoiGianXuatBan = t.ThoiGianXuatBan,
                    GameId = t.GameId,
                    CreatedDate = t.CreatedDate,
                    CreatedBy = t.CreatedBy,
                    IsDeleted = t.IsDeleted,

                    // 🔹 Media
                    Medias = tm.ToList()
                }
            ).FirstOrDefaultAsync();

            return item;
        }

        public async Task<List<TinTucDto>> GetRelatedAsync(TinTuc tinTuc)
        {
            return await GetQueryable()
                .Where(t => t.Id != tinTuc.Id
                        && t.TrangThai == TrangThaiTinTucConstant.Published
                         && t.LoaiTinTuc == tinTuc.LoaiTinTuc)
                .OrderBy(_ => Guid.NewGuid())
                .Take(8)
                .Select(t => new TinTucDto
                {
                    Id = t.Id,
                    TieuDe = t.TieuDe,
                    Slug = t.Slug,
                    CreatedDate = t.CreatedDate,

                    ThumbnailUrl = _mediaService.GetQueryable()
                        .Where(m => !m.IsDeleted
                                 && m.EntityId == t.Id
                                 && m.EntityType == "COVER")
                        .OrderBy(m => m.SortOrder)
                        .Select(m => m.Url)
                        .FirstOrDefault()
                })
                .ToListAsync();
        }
    }
}