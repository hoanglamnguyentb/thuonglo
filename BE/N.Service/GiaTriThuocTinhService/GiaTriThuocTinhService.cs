using Microsoft.EntityFrameworkCore;
using N.Model;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Common.Service;
using N.Service.Core.Mapper;
using N.Service.GiaTriThuocTinhService.Dto;
using N.Service.GiaTriThuocTinhService.Request;

namespace N.Service.GiaTriThuocTinhService
{
    public interface IGiaTriThuocTinhService : IService<GiaTriThuocTinh>
    {
        Task<PagedList<GiaTriThuocTinhDto>> GetList(GiaTriThuocTinhSearchRequest search);

        Task<GiaTriThuocTinhDto?> GetDetail(Guid id);
    }

    public class GiaTriThuocTinhService : Service<GiaTriThuocTinh>, IGiaTriThuocTinhService
    {
        private readonly IMapper _mapper;

        public GiaTriThuocTinhService(AppDbContext context, IMapper mapper) : base(context)
        {
            _mapper = mapper;
        }

        public async Task<PagedList<GiaTriThuocTinhDto>> GetList(GiaTriThuocTinhSearchRequest search)
        {
            try
            {
                var query = GetQueryable().Where(x => !x.IsDeleted);

                var totalCount = await query.CountAsync();
                var items = await query
                    .OrderByDescending(x => x.CreatedDate)
                    .Skip((search.PageIndex - 1) * search.PageSize)
                    .Take(search.PageSize)
                    .Select(x => _mapper.Map<GiaTriThuocTinh, GiaTriThuocTinhDto>(x))
                    .ToListAsync();

                return new PagedList<GiaTriThuocTinhDto>(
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

        public async Task<GiaTriThuocTinhDto?> GetDetail(Guid id)
        {
            var GiaTriThuocTinh = await GetByIdAsync(id);
            return GiaTriThuocTinh != null ? _mapper.Map<GiaTriThuocTinh, GiaTriThuocTinhDto>(GiaTriThuocTinh) : null;
        }
    }
}