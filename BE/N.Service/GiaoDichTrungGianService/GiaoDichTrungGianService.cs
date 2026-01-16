using Microsoft.EntityFrameworkCore;
using N.Model;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Common.Service;
using N.Service.Core.Mapper;
using N.Service.GiaoDichTrungGianService.Dto;
using N.Service.GiaoDichTrungGianService.Request;

namespace N.Service.GiaoDichTrungGianService
{
    public interface IGiaoDichTrungGianService : IService<GiaoDichTrungGian>
    {
        Task<PagedList<GiaoDichTrungGianDto>> GetList(GiaoDichTrungGianSearchRequest search);

        Task<GiaoDichTrungGianDto?> GetDetail(Guid id);

        Task<bool> ExistsByMaGiaoDichAsync(string maGiaoDich);

        Task<GiaoDichTrungGian?> GetByMaGiaoDich(string maGiaoDich);
    }

    public class GiaoDichTrungGianService : Service<GiaoDichTrungGian>, IGiaoDichTrungGianService
    {
        private readonly IMapper _mapper;

        public GiaoDichTrungGianService(AppDbContext context, IMapper mapper) : base(context)
        {
            _mapper = mapper;
        }

        public async Task<PagedList<GiaoDichTrungGianDto>> GetList(GiaoDichTrungGianSearchRequest search)
        {
            try
            {
                var query = GetQueryable();
                if (search != null)
                {

                    if (!string.IsNullOrEmpty(search.TrangThaiGiaoDich))
                    {
                        query = query.Where(x => x.TrangThaiGiaoDich == search.TrangThaiGiaoDich);
                    }
                    if (!string.IsNullOrEmpty(search.SearchText))
                    {
                        var keyWord = search.SearchText;
                        query = query.Where(x => x.MaGiaoDich.Contains(keyWord) || x.TenBenMua.Contains(keyWord)
                        || x.TenBenBan.Contains(keyWord) || x.UidBenBan.Contains(keyWord)
                        || x.TenBenMua.Contains(keyWord) || x.UidBenMua.Contains(keyWord));
                    }
                    if (!string.IsNullOrEmpty(search.LoaiTimKiem))
                    {
                        var loaiTimKiem = search.LoaiTimKiem;
                        if(loaiTimKiem == "MA_GIAO_DICH")
                        {
                            query = query.Where(x => x.MaGiaoDich == search.MaGiaoDich);
                        }
                        else
                        {
                            query = query.Where(x => x.UidBenBan == search.MaGiaoDich || x.UidBenMua == search.MaGiaoDich);
                        }
                    } else
                    {
                        if (!string.IsNullOrEmpty(search.MaGiaoDich))
                        {
                            query = query.Where(x => x.MaGiaoDich == search.MaGiaoDich);
                        }
                    }
                }

                var totalCount = await query.CountAsync();
                var items = await query
                    .OrderByDescending(x => x.CreatedDate)
                    .Skip((search.PageIndex - 1) * search.PageSize)
                    .Take(search.PageSize)
                    .Select(x => _mapper.Map<GiaoDichTrungGian, GiaoDichTrungGianDto>(x))
                    .ToListAsync();

                return new PagedList<GiaoDichTrungGianDto>(
                    items,
                    search.PageIndex,
                    search.PageSize,
                    totalCount
                );
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public async Task<GiaoDichTrungGianDto?> GetDetail(Guid id)
        {
            var GiaoDichTrungGian = await GetByIdAsync(id);
            return GiaoDichTrungGian != null ? _mapper.Map<GiaoDichTrungGian, GiaoDichTrungGianDto>(GiaoDichTrungGian) : null;
        }

        public async Task<bool> ExistsByMaGiaoDichAsync(string maGiaoDich)
        {
            return await GetQueryable()
                .AsNoTracking()
                .AnyAsync(x => !x.IsDeleted && x.MaGiaoDich == maGiaoDich);
        }

        public async Task<GiaoDichTrungGian?> GetByMaGiaoDich(string maGiaoDich)
        {
            var gDTG = await GetQueryable().FirstOrDefaultAsync(x => x.MaGiaoDich == maGiaoDich);
            return gDTG;
        }
    }
}