using Microsoft.EntityFrameworkCore;
using N.Model;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Common.Service;
using N.Service.Core.Mapper;
using N.Service.ThanhToanService.Dto;
using N.Service.ThanhToanService.Request;

namespace N.Service.ThanhToanService
{
    public interface IThanhToanService : IService<ThanhToan>
    {
        Task<PagedList<ThanhToanDto>> GetList(ThanhToanSearchRequest search);

        Task<ThanhToanDto?> GetDetail(Guid id);
    }

    public class ThanhToanService : Service<ThanhToan>, IThanhToanService
    {
        private readonly IMapper _mapper;

        public ThanhToanService(AppDbContext context, IMapper mapper) : base(context)
        {
            _mapper = mapper;
        }

        public async Task<PagedList<ThanhToanDto>> GetList(ThanhToanSearchRequest search)
        {
            try
            {
                var query = GetQueryable().Where(x => !x.IsDeleted);

                var totalCount = await query.CountAsync();
                var items = await query
                    .OrderByDescending(x => x.CreatedDate)
                    .Skip((search.PageIndex - 1) * search.PageSize)
                    .Take(search.PageSize)
                    .Select(x => _mapper.Map<ThanhToan, ThanhToanDto>(x))
                    .ToListAsync();

                return new PagedList<ThanhToanDto>(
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

        public async Task<ThanhToanDto?> GetDetail(Guid id)
        {
            var ThanhToan = await GetByIdAsync(id);
            return ThanhToan != null ? _mapper.Map<ThanhToan, ThanhToanDto>(ThanhToan) : null;
        }
    }
}