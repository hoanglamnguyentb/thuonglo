using Microsoft.EntityFrameworkCore;
using N.Model;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Common.Service;
using N.Service.Core.Mapper;
using N.Service.LogGiaoDichService.Dto;
using N.Service.LogGiaoDichService.Request;
using Newtonsoft.Json;

namespace N.Service.LogGiaoDichService
{
    public interface ILogGiaoDichService : IService<LogGiaoDich>
    {
        Task<PagedList<LogGiaoDichDto>> GetList(LogGiaoDichSearchRequest search);

        Task<LogGiaoDichDto?> GetDetail(Guid id);

        Task CreateGiaoDichLogAsync(string maGiaoDich, string maGiaoDichSePay, string loaiGiaoDich, string hanhDong, string ketQuaXuLy, decimal? soTien = null, DateTime? thoiDiemThanhToan = null, string? noiDung = null, object? rawCallback = null, string? loiXuLy = null);
    }

    public class LogGiaoDichService : Service<LogGiaoDich>, ILogGiaoDichService
    {
        private readonly IMapper _mapper;

        public LogGiaoDichService(AppDbContext context, IMapper mapper) : base(context)
        {
            _mapper = mapper;
        }

        public async Task<PagedList<LogGiaoDichDto>> GetList(LogGiaoDichSearchRequest search)
        {
            try
            {
                var query = GetQueryable().Where(x => !x.IsDeleted);

                var totalCount = await query.CountAsync();
                var items = await query
                    .OrderByDescending(x => x.CreatedDate)
                    .Skip((search.PageIndex - 1) * search.PageSize)
                    .Take(search.PageSize)
                    .Select(x => _mapper.Map<LogGiaoDich, LogGiaoDichDto>(x))
                    .ToListAsync();

                return new PagedList<LogGiaoDichDto>(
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

        public async Task<LogGiaoDichDto?> GetDetail(Guid id)
        {
            var LogGiaoDich = await GetByIdAsync(id);
            return LogGiaoDich != null ? _mapper.Map<LogGiaoDich, LogGiaoDichDto>(LogGiaoDich) : null;
        }

        public async Task CreateGiaoDichLogAsync(
            string maGiaoDich,
            string maGiaoDichSePay,
            string loaiGiaoDich,
            string hanhDong,
            string ketQuaXuLy,
            decimal? soTien = null,
            DateTime? thoiDiemThanhToan = null,
            string? noiDung = null,
            object? rawCallback = null,
            string? loiXuLy = null)
        {
            await CreateAsync(new LogGiaoDich
            {
                MaGiaoDich = maGiaoDich,
                MaGiaoDichSePay = maGiaoDichSePay,
                LoaiGiaoDich = loaiGiaoDich,
                HanhDong = hanhDong,

                // Callback info
                SoTien = soTien,
                ThoiDiemThanhToan = thoiDiemThanhToan,

                // Xử lý
                DaXuLy = ketQuaXuLy == "SUCCESS",
                KetQuaXuLy = ketQuaXuLy,
                LoiXuLy = loiXuLy,
                NoiDung = noiDung,

                // Raw
                RawCallbackJson = rawCallback != null
                    ? JsonConvert.SerializeObject(rawCallback)
                    : null
            });
        }
    }
}