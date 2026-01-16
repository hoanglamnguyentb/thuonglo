using Microsoft.EntityFrameworkCore;
using N.Model;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Common.Service;
using N.Service.Core.Mapper;
using N.Service.DonHangChiTietService.Dto;
using N.Service.DonHangChiTietService.Request;

namespace N.Service.DonHangChiTietService
{
    public interface IDonHangChiTietService : IService<DonHangChiTiet>
    {
        Task<PagedList<DonHangChiTietDto>> GetList(DonHangChiTietSearchRequest search);

        Task<DonHangChiTietDto?> GetDetail(Guid id);

        Task<List<DonHangChiTiet>> GetByDonHangId(Guid id);
    }

    public class DonHangChiTietService : Service<DonHangChiTiet>, IDonHangChiTietService
    {
        private readonly IMapper _mapper;

        public DonHangChiTietService(AppDbContext context, IMapper mapper) : base(context)
        {
            _mapper = mapper;
        }

        public async Task<PagedList<DonHangChiTietDto>> GetList(DonHangChiTietSearchRequest search)
        {
            try
            {
                var query = GetQueryable().Where(x => !x.IsDeleted);

                var totalCount = await query.CountAsync();
                var items = await query
                    .OrderByDescending(x => x.CreatedDate)
                    .Skip((search.PageIndex - 1) * search.PageSize)
                    .Take(search.PageSize)
                    .Select(x => _mapper.Map<DonHangChiTiet, DonHangChiTietDto>(x))
                    .ToListAsync();

                return new PagedList<DonHangChiTietDto>(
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

        public async Task<DonHangChiTietDto?> GetDetail(Guid id)
        {
            var DonHangChiTiet = await GetByIdAsync(id);
            return DonHangChiTiet != null ? _mapper.Map<DonHangChiTiet, DonHangChiTietDto>(DonHangChiTiet) : null;
        }

        public async Task<List<DonHangChiTiet>> GetByDonHangId(Guid id)
        {
            return await GetQueryable().Where(x => x.DonHangId == id).ToListAsync();
        }
    }
}