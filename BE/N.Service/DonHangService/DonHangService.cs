using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using N.Api.Hellper;
using N.Model;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Common.Service;
using N.Service.Constant;
using N.Service.Core.Mapper;
using N.Service.DonHangChiTietService;
using N.Service.DonHangService.Dto;
using N.Service.DonHangService.Request;
using static Microsoft.EntityFrameworkCore.DbLoggerCategory;

namespace N.Service.DonHangService
{
    public interface IDonHangService : IService<DonHang>
    {
        Task<PagedList<DonHangDto>> GetList(DonHangSearchRequest search);

        Task<DonHangDto?> GetDetail(Guid id);

        Task<string> GenerateMaDonHangAsync();

        Task<DonHang?> GetByMaDonHang(string maDonHang);

        Task<int> SoDonDangCho(Guid userId);
        Task<DonHangDto?> GetDetailByMaDonHang(string maDonHang);
        Task<string?> GetMaDonHangByTaiKhoanId(Guid taiKhoanId);

    }

    public class DonHangService : Service<DonHang>, IDonHangService
    {
        private readonly IMapper _mapper;
        private readonly IConfiguration _config;
        private readonly IDonHangChiTietService _donHangChiTietService;

        public DonHangService(AppDbContext context, IMapper mapper, IConfiguration config, IDonHangChiTietService donHangChiTietService) : base(context)
        {
            _mapper = mapper;
            _config = config;
            _donHangChiTietService = donHangChiTietService;
        }

        public async Task<PagedList<DonHangDto>> GetList(DonHangSearchRequest search)
        {
            var query = GetQueryable()
                .Where(x => !x.IsDeleted);

            if (!string.IsNullOrEmpty(search.LoaiGiaoDich))
                query = query.Where(x => x.LoaiGiaoDich == search.LoaiGiaoDich);

            if (!string.IsNullOrEmpty(search.MaGiaoDich))
                query = query.Where(x => x.MaGiaoDich == search.MaGiaoDich);

            if (!string.IsNullOrEmpty(search.MaDonHang))
                query = query.Where(x => x.MaDonHang == search.MaDonHang);

            if (!string.IsNullOrEmpty(search.TrangThai))
                query = query.Where(x => x.TrangThai == search.TrangThai);

            if (!string.IsNullOrEmpty(search.SearchText))
            {
                var keyWord = search.SearchText;
                query = query.Where(x =>
                    x.MaDonHang!.Contains(keyWord) ||
                    x.NguoiMuaTaiKhoan!.Contains(keyWord) ||
                    x.NguoiMuaTen!.Contains(keyWord));
            }

            if (search.NguoiMuaId != null)
                query = query.Where(x => x.NguoiMuaId == search.NguoiMuaId);

            var totalCount = await query.CountAsync();

            var items = await query
                .OrderByDescending(x => x.CreatedDate)
                .Skip((search.PageIndex - 1) * search.PageSize)
                .Take(search.PageSize)
                .Select(x => new DonHangDto
                {
                    Id = x.Id,
                    MaDonHang = x.MaDonHang,
                    MaGiaoDich = x.MaGiaoDich,
                    TrangThai = x.TrangThai,
                    CreatedDate = x.CreatedDate,
                    TongTien = x.TongTien,
                    ChiTiets = _donHangChiTietService.GetQueryable().Where(ct => ct.DonHangId == x.Id).ToList(),
                    QrUrl = x.QrUrl,
                    ExpireAt = x.ExpireAt,
                })
                .ToListAsync();

            return new PagedList<DonHangDto>(items, search.PageIndex, search.PageSize, totalCount);
        }

        public async Task<DonHangDto?> GetDetail(Guid id)
        {
            var DonHang = await GetByIdAsync(id);
            return DonHang != null ? _mapper.Map<DonHang, DonHangDto>(DonHang) : null;
        }

        public async Task<DonHang?> GetByMaDonHang(string maDonHang)
        {
            var donHang = await GetQueryable().FirstOrDefaultAsync(x => x.MaDonHang == maDonHang);
            return donHang;
        }

        public async Task<string> GenerateMaDonHangAsync()
        {
            var today = DateTime.Now.ToString("yyMMdd");

            using var tran = await _context.Database.BeginTransactionAsync();

            var counter = await _context.DonHangCounter
                .FromSqlRaw(
                    "SELECT * FROM DonHangCounter WITH (UPDLOCK, HOLDLOCK) WHERE Ngay = {0}",
                    today)
                .FirstOrDefaultAsync();

            if (counter == null)
            {
                counter = new DonHangCounter
                {
                    Ngay = today,
                    SoThuTu = 0
                };
                _context.DonHangCounter.Add(counter);
            }

            counter.SoThuTu++;

            await _context.SaveChangesAsync();
            await tran.CommitAsync();

            return $"SEVQR{today}{counter.SoThuTu:D3}";//DH11112012
        }

        public async Task<int> SoDonDangCho(Guid userId)
        {
            var timeout = _config.GetValue<int>(
                "DonHangSetting:GiuChoTimeoutPhut",
                10
            );
            var soDonDangCho = await GetQueryable().AsNoTracking().CountAsync(x =>
                x.NguoiMuaId == userId &&
                x.LoaiGiaoDich == LoaiGiaoDichConstant.MUA_TAI_KHOAN &&
                x.TrangThai == TrangThaiDonHangConstant.CHO_THANH_TOAN &&
                x.CreatedDate >= DateTime.Now.AddMinutes(-timeout)
            );
            return soDonDangCho;
        }

        public async Task<DonHangDto?> GetDetailByMaDonHang(string maDonHang)
        {
            var item = await  GetQueryable()
                .OrderByDescending(x => x.CreatedDate).
                Where(x => x.MaDonHang == maDonHang)
                .Select(x => new DonHangDto
                {
                    Id = x.Id,
                    MaDonHang = x.MaDonHang,
                    MaGiaoDich = x.MaGiaoDich,
                    TrangThai = x.TrangThai,
                    CreatedDate = x.CreatedDate,
                    TongTien = x.TongTien,
                    ChiTiets = _donHangChiTietService.GetQueryable().Where(ct => ct.DonHangId == x.Id).ToList(),
                    QrUrl = x.QrUrl,
                    ExpireAt = x.ExpireAt,
                })
                .FirstOrDefaultAsync();
            return item;
        }

        public async Task<string?> GetMaDonHangByTaiKhoanId(Guid taiKhoanId)
        {
            var maDonHang = await (
                from ct in _donHangChiTietService.GetQueryable()
                join dh in GetQueryable()
                    on ct.DonHangId equals dh.Id
                where ct.TaiKhoanId == taiKhoanId
                select dh.MaDonHang
            ).FirstOrDefaultAsync();

            return maDonHang;
        }
    }
}