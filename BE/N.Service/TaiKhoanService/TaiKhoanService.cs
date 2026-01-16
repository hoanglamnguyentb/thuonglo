using Microsoft.EntityFrameworkCore;
using N.Model;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Common.Service;
using N.Service.Constant;
using N.Service.Core.Mapper;
using N.Service.DonHangChiTietService;
using N.Service.DonHangService;
using N.Service.MediaService;
using N.Service.TaiKhoanService.Dto;
using N.Service.TaiKhoanService.Request;
using N.Service.AesEncryptionService;
using Org.BouncyCastle.Math.EC.Rfc7748;

namespace N.Service.TaiKhoanService
{
    public interface ITaiKhoanService : IService<TaiKhoan>
    {
        Task<PagedList<TaiKhoanDto>> GetList(TaiKhoanSearchRequest search);

        Task<TaiKhoanDto?> GetDetail(Guid id, bool revealSensitive = false);

        Task<TaiKhoanDto?> GetDetailByCode(string tkCode);

        Task<List<TaiKhoan>> GetByIdsAsync(List<Guid> ids);
        Task<List<TaiKhoanDto>> GetDtoByIdsAsync(List<Guid> ids);

        Task<List<TaiKhoan>> GetByDonHangId(Guid id);

        Task<List<TaiKhoanDto>> GetRelatedAsync(TaiKhoan taiKhoan);

        Task<bool> ExistsByCodeAsync(string code);
        Task<PagedList<TaiKhoanDto>> GetListForUser(TaiKhoanSearchRequest search);
    }

    public class TaiKhoanService : Service<TaiKhoan>, ITaiKhoanService
    {
        private readonly IMapper _mapper;
        private readonly IMediaService _mediaService;
        private readonly IDonHangService _donHangService;
        private readonly IDonHangChiTietService _donHangChiTietService;
        private readonly IEncryptionService _encryptionService;

        public TaiKhoanService(AppDbContext context, IMapper mapper, IMediaService mediaService, 
            IDonHangService donHangService, IDonHangChiTietService donHangChiTietService, 
            IEncryptionService encryptionService) : base(context)
        {
            _mapper = mapper;
            _mediaService = mediaService;
            _donHangService = donHangService;
            _donHangChiTietService = donHangChiTietService;
            _encryptionService = encryptionService;
        }

        public async Task<PagedList<TaiKhoanDto>> GetList(TaiKhoanSearchRequest search)
        {
            var baseQuery = GetQueryable().Where(x => !x.IsDeleted);

            if (!string.IsNullOrWhiteSpace(search.GameCode))
                baseQuery = baseQuery.Where(x => x.GameCode.Contains(search.GameCode));

            if (!string.IsNullOrWhiteSpace(search.Code))
                baseQuery = baseQuery.Where(x => x.Code.Contains(search.Code));

            if (!string.IsNullOrWhiteSpace(search.TrangThai))
                baseQuery = baseQuery.Where(x => x.TrangThai == search.TrangThai);

            if (search.GiaTu.HasValue)
                baseQuery = baseQuery.Where(x => x.GiaKhuyenMai >= search.GiaTu.Value);

            if (search.GiaDen.HasValue)
                baseQuery = baseQuery.Where(x => x.GiaKhuyenMai <= search.GiaDen.Value);

            if (search.NguoiMuaId != null)
                baseQuery = baseQuery.Where(x => x.NguoiMuaId == search.NguoiMuaId);

            if (search.TrangThaiList != null)
                baseQuery = baseQuery.Where(x => search.TrangThaiList.Contains(x.TrangThai));

            if (!string.IsNullOrEmpty(search.SearchText))
            {
                var keyWord = search.SearchText;
                baseQuery = baseQuery.Where(x =>
                    x.Code!.Contains(keyWord));
            }

            var totalCount = await baseQuery.CountAsync();

            var pageIds = await baseQuery
                .OrderByDescending(x => x.CreatedDate)
                .Skip((search.PageIndex - 1) * search.PageSize)
                .Take(search.PageSize)
                .Select(x => x.Id)
                .ToListAsync();

            if (!pageIds.Any())
                return new PagedList<TaiKhoanDto>(new List<TaiKhoanDto>(), search.PageIndex, search.PageSize, totalCount);

            // 1️⃣ Lấy dữ liệu TaiKhoan
            var taiKhoans = await baseQuery
                .Where(x => pageIds.Contains(x.Id))
                .ToListAsync();

            var taiKhoanIds = taiKhoans.Select(x => x.Id).ToList();

            // 2️⃣ Lấy Media cho các TaiKhoan trên
            var medias = await _mediaService.GetQueryable()
                .Where(m => !m.IsDeleted && taiKhoanIds.Contains(m.EntityId))
                .ToListAsync();

            // 3️⃣ Tạo DTO
            var items = taiKhoans
                .Select(tk =>
                {
                    var tkMedias = medias.Where(m => m.EntityId == tk.Id).ToList();
                    return new TaiKhoanDto
                    {
                        Id = tk.Id,
                        Code = tk.Code,
                        GameId = tk.GameId,
                        GameCode = tk.GameCode,
                        TrangThai = tk.TrangThai,

                        GiaGoc = tk.GiaGoc,
                        GiaKhuyenMai = tk.GiaKhuyenMai,
                        MoTa = tk.MoTa,

                        // ===== Thông tin bàn giao (ENCRYPT) =====
                        LoginUser = ((search.NguoiMuaId.HasValue && tk.NguoiMuaId == search.NguoiMuaId && tk.DaTraThongTin) || search.RevealSensitive)
                            ? _encryptionService.Decrypt(tk.LoginUserEncrypted) : null,
                        LoginPassword = ((search.NguoiMuaId.HasValue && tk.NguoiMuaId == search.NguoiMuaId && tk.DaTraThongTin) || search.RevealSensitive)
                            ? _encryptionService.Decrypt(tk.LoginPasswordEncrypted) : null,
                        Email = ((search.NguoiMuaId.HasValue && tk.NguoiMuaId == search.NguoiMuaId && tk.DaTraThongTin) || search.RevealSensitive)
                            ? _encryptionService.Decrypt(tk.EmailEncrypted) : null,
                        EmailPassword = ((search.NguoiMuaId.HasValue && tk.NguoiMuaId == search.NguoiMuaId && tk.DaTraThongTin) || search.RevealSensitive)
                            ? _encryptionService.Decrypt(tk.EmailPasswordEncrypted) : null,
                        ThongTinKhac = tk.ThongTinKhac,

                        // ===== Quản lý =====
                        NguoiMuaId = tk.NguoiMuaId,
                        ThoiDiemBan = tk.ThoiDiemBan,
                        DaTraThongTin = tk.DaTraThongTin,
                        ThoiDiemGiuCho = tk.ThoiDiemGiuCho,
                        DonHangGiuChoId = tk.DonHangGiuChoId,

                        // ===== Thông tin chung =====
                        ThongTinChiTiet = tk.ThongTinChiTiet,
                        LoaiTaiKhoan = tk.LoaiTaiKhoan,
                        SkinDao = tk.SkinDao,
                        SkinSung = tk.SkinSung,

                        // ===== Valorant =====
                        PlatForm = tk.PlatForm,
                        KhuVuc = tk.KhuVuc,
                        Rank = tk.Rank,
                        Level = tk.Level,
                        Vp = tk.Vp,
                        BattlePass = tk.BattlePass,

                        // ===== DeltaForce =====
                        LevelChienDich = tk.LevelChienDich,
                        LevelChienTruong = tk.LevelChienTruong,

                        // ===== Media =====
                        Medias = tkMedias,
                        ThumbnailUrl = tkMedias
                            .OrderBy(m => m.SortOrder)
                            .Select(m => m.Url)
                            .FirstOrDefault(),

                        CreatedDate = tk.CreatedDate,
                        UpdatedDate = tk.UpdatedDate
                    };
                })
                .OrderByDescending(x => x.CreatedDate)
                .ToList();

            return new PagedList<TaiKhoanDto>(items, search.PageIndex, search.PageSize, totalCount);
        }

        public async Task<PagedList<TaiKhoanDto>> GetListForUser(TaiKhoanSearchRequest search)
        {
            var baseQuery = GetQueryable().Where(x => !x.IsDeleted);

            if (!string.IsNullOrWhiteSpace(search.GameCode))
                baseQuery = baseQuery.Where(x => x.GameCode.Contains(search.GameCode));

            if (!string.IsNullOrWhiteSpace(search.Code))
                baseQuery = baseQuery.Where(x => x.Code.Contains(search.Code));

            if (!string.IsNullOrWhiteSpace(search.TrangThai))
                baseQuery = baseQuery.Where(x => x.TrangThai == search.TrangThai);

            if (search.GiaTu.HasValue)
                baseQuery = baseQuery.Where(x => x.GiaKhuyenMai >= search.GiaTu.Value);

            if (search.GiaDen.HasValue)
                baseQuery = baseQuery.Where(x => x.GiaKhuyenMai <= search.GiaDen.Value);

            if (search.NguoiMuaId != null)
                baseQuery = baseQuery.Where(x => x.NguoiMuaId == search.NguoiMuaId);

            if (search.TrangThaiList != null)
                baseQuery = baseQuery.Where(x => search.TrangThaiList.Contains(x.TrangThai));

            if (!string.IsNullOrEmpty(search.SearchText))
            {
                var keyWord = search.SearchText;
                baseQuery = baseQuery.Where(x =>
                    x.Code!.Contains(keyWord));
            }

            var totalCount = await baseQuery.CountAsync();

            var pageIds = await baseQuery
                .OrderByDescending(x => x.CreatedDate)
                .Skip((search.PageIndex - 1) * search.PageSize)
                .Take(search.PageSize)
                .Select(x => x.Id)
                .ToListAsync();

            if (!pageIds.Any())
                return new PagedList<TaiKhoanDto>(new List<TaiKhoanDto>(), search.PageIndex, search.PageSize, totalCount);

            // 1️⃣ Lấy dữ liệu TaiKhoan
            var taiKhoans = await baseQuery
                .Where(x => pageIds.Contains(x.Id))
                .ToListAsync();

            var taiKhoanIds = taiKhoans.Select(x => x.Id).ToList();

            // 2️⃣ Lấy Media cho các TaiKhoan trên
            var medias = await _mediaService.GetQueryable()
                .Where(m => !m.IsDeleted && taiKhoanIds.Contains(m.EntityId))
                .ToListAsync();

            // 3️⃣ Tạo DTO
            var items = taiKhoans
                .Select(tk =>
                {
                    var tkMedias = medias.Where(m => m.EntityId == tk.Id).ToList();
                    return new TaiKhoanDto
                    {
                        Id = tk.Id,
                        Code = tk.Code,
                        GameId = tk.GameId,
                        GameCode = tk.GameCode,
                        TrangThai = tk.TrangThai,

                        GiaGoc = tk.GiaGoc,
                        GiaKhuyenMai = tk.GiaKhuyenMai,
                        MoTa = tk.MoTa,

                        // ===== Quản lý =====
                        NguoiMuaId = tk.NguoiMuaId,
                        ThoiDiemBan = tk.ThoiDiemBan,
                        DaTraThongTin = tk.DaTraThongTin,
                        ThoiDiemGiuCho = tk.ThoiDiemGiuCho,
                        DonHangGiuChoId = tk.DonHangGiuChoId,

                        // ===== Thông tin chung =====
                        ThongTinChiTiet = tk.ThongTinChiTiet,
                        LoaiTaiKhoan = tk.LoaiTaiKhoan,
                        SkinDao = tk.SkinDao,
                        SkinSung = tk.SkinSung,

                        // ===== Valorant =====
                        PlatForm = tk.PlatForm,
                        KhuVuc = tk.KhuVuc,
                        Rank = tk.Rank,
                        Level = tk.Level,
                        Vp = tk.Vp,
                        BattlePass = tk.BattlePass,

                        // ===== DeltaForce =====
                        LevelChienDich = tk.LevelChienDich,
                        LevelChienTruong = tk.LevelChienTruong,

                        // ===== Media =====
                        Medias = tkMedias,
                        ThumbnailUrl = tkMedias
                            .OrderBy(m => m.SortOrder)
                            .Select(m => m.Url)
                            .FirstOrDefault(),

                        CreatedDate = tk.CreatedDate,
                        UpdatedDate = tk.UpdatedDate
                    };
                })
                .OrderByDescending(x => x.CreatedDate)
                .ToList();

            return new PagedList<TaiKhoanDto>(items, search.PageIndex, search.PageSize, totalCount);
        }

        public async Task<List<TaiKhoanDto>> GetDtoByIdsAsync(List<Guid> ids)
        {
            return await GetQueryable()
                .Where(x => ids.Contains(x.Id)
                         && x.TrangThai != TrangThaiTaiKhoanConstant.DA_BAN)
                .Select(x => new TaiKhoanDto
                {
                    Id = x.Id,
                    Code = x.Code,
                    GameId = x.GameId,
                    GameCode = x.GameCode,
                    TrangThai = x.TrangThai,
                    GiaGoc = x.GiaGoc,
                    GiaKhuyenMai = x.GiaKhuyenMai,
                    MoTa = x.MoTa,

                    // ===== Thông tin chung =====
                    ThongTinChiTiet = x.ThongTinChiTiet,
                    LoaiTaiKhoan = x.LoaiTaiKhoan,
                    SkinDao = x.SkinDao,
                    SkinSung = x.SkinSung,

                    // ===== Valorant =====
                    PlatForm = x.PlatForm,
                    KhuVuc = x.KhuVuc,
                    Rank = x.Rank,
                    Level = x.Level,
                    Vp = x.Vp,
                    BattlePass = x.BattlePass,

                    // ===== DeltaForce =====
                    LevelChienDich = x.LevelChienDich,
                    LevelChienTruong = x.LevelChienTruong,

                    // ===== Thumbnail =====
                    ThumbnailUrl = _mediaService.GetQueryable()
                        .Where(m => !m.IsDeleted
                                 && m.EntityId == x.Id)
                        .OrderBy(m => m.SortOrder)
                        .Select(m => m.Url)
                        .FirstOrDefault()
                })
                .ToListAsync();
        }

        public async Task<List<TaiKhoan>> GetByIdsAsync(List<Guid> ids)
        {
            return await GetQueryable()
                .Where(x => ids.Contains(x.Id)
                         && x.TrangThai != TrangThaiTaiKhoanConstant.DA_BAN).ToListAsync();
            
        }

        public async Task<TaiKhoanDto?> GetDetail(Guid id, bool revealSensitive = false)
        {
            var baseQuery = GetQueryable()
                .Where(x => !x.IsDeleted);

            var data = await (
                from tk in baseQuery
                join m in _mediaService.GetQueryable()
                    on tk.Id equals m.EntityId into gm
                from media in gm.DefaultIfEmpty()
                orderby tk.CreatedDate descending
                select new
                {
                    TaiKhoan = tk,
                    Media = media
                }
            ).ToListAsync();

            var item = data
                .GroupBy(x => x.TaiKhoan)
                .Select(g => new TaiKhoanDto
                {
                    Id = g.Key.Id,
                    Code = g.Key.Code,
                    GameId = g.Key.GameId,
                    GameCode = g.Key.GameCode,
                    TrangThai = g.Key.TrangThai,
                    GiaGoc = g.Key.GiaGoc,
                    GiaKhuyenMai = g.Key.GiaKhuyenMai,
                    MoTa = g.Key.MoTa,
                    NguoiMuaId = g.Key.NguoiMuaId,
                    ThoiDiemBan = g.Key.ThoiDiemBan,
                    DaTraThongTin = g.Key.DaTraThongTin,

                    // Decrypt sensitive info if requested
                    LoginUser = revealSensitive ? _encryptionService.Decrypt(g.Key.LoginUserEncrypted) : null,
                    LoginPassword = revealSensitive ? _encryptionService.Decrypt(g.Key.LoginPasswordEncrypted) : null,
                    Email = revealSensitive ? _encryptionService.Decrypt(g.Key.EmailEncrypted) : null,
                    EmailPassword = revealSensitive ? _encryptionService.Decrypt(g.Key.EmailPasswordEncrypted) : null,
                    ThongTinKhac = g.Key.ThongTinKhac,

                    Medias = g
                        .Where(x => x.Media != null)
                        .Select(x => x.Media)
                        .ToList()
                }).Where(x => x.Id == id).FirstOrDefault();

            return item;
        }

        public async Task<TaiKhoanDto?> GetDetailByCode(string tkCode)
        {
            var query =
                from tk in GetQueryable()
                join m in _mediaService.GetQueryable()
                    on tk.Id equals m.EntityId into mediaGroup
                select new TaiKhoanDto
                {
                    Id = tk.Id,
                    Code = tk.Code,
                    GameId = tk.GameId,
                    GameCode = tk.GameCode,
                    TrangThai = tk.TrangThai,

                    GiaGoc = tk.GiaGoc,
                    GiaKhuyenMai = tk.GiaKhuyenMai,
                    MoTa = tk.MoTa,

                    // ===== Quản lý =====
                    NguoiMuaId = tk.NguoiMuaId,
                    ThoiDiemBan = tk.ThoiDiemBan,
                    DaTraThongTin = tk.DaTraThongTin,
                    ThoiDiemGiuCho = tk.ThoiDiemGiuCho,
                    DonHangGiuChoId = tk.DonHangGiuChoId,

                    // ===== Thông tin chung =====
                    ThongTinChiTiet = tk.ThongTinChiTiet,
                    LoaiTaiKhoan = tk.LoaiTaiKhoan,
                    SkinDao = tk.SkinDao,
                    SkinSung = tk.SkinSung,

                    // ===== Valorant =====
                    PlatForm = tk.PlatForm,
                    KhuVuc = tk.KhuVuc,
                    Rank = tk.Rank,
                    Level = tk.Level,
                    Vp = tk.Vp,
                    BattlePass = tk.BattlePass,

                    // ===== DeltaForce =====
                    LevelChienDich = tk.LevelChienDich,
                    LevelChienTruong = tk.LevelChienTruong,

                    // ===== Audit =====
                    CreatedBy = tk.CreatedBy,
                    UpdatedBy = tk.UpdatedBy,

                    Medias = mediaGroup.ToList()
                };

            return await query
                .Where(x => x.Code == tkCode)
                .FirstOrDefaultAsync();
        }

        public async Task<List<TaiKhoan>> GetByDonHangId(Guid id)
        {
            var query = from tk in GetQueryable()
                        join dhct in _donHangChiTietService.GetQueryable()
                        on tk.Id equals dhct.TaiKhoanId
                        join dh in _donHangService.GetQueryable()
                        on dhct.DonHangId equals dh.Id
                        where dh.Id == id && !tk.IsDeleted && !dhct.IsDeleted && !dh.IsDeleted
                        select tk;
            return await query.ToListAsync();
        }

        public async Task<List<TaiKhoanDto>> GetRelatedAsync(TaiKhoan taiKhoan)
        {
            return await GetQueryable()
                .Where(t => t.GameCode == taiKhoan.GameCode
                        && t.Id != taiKhoan.Id
                        && (t.TrangThai == TrangThaiTaiKhoanConstant.DANG_BAN || t.TrangThai == TrangThaiTaiKhoanConstant.DANG_GIU_CHO)
                         )
                .OrderBy(_ => Guid.NewGuid())
                .Take(8)
                .Select(tk => new TaiKhoanDto
                {
                    Id = tk.Id,
                    Code = tk.Code,
                    GameId = tk.GameId,
                    GameCode = tk.GameCode,
                    TrangThai = tk.TrangThai,

                    GiaGoc = tk.GiaGoc,
                    GiaKhuyenMai = tk.GiaKhuyenMai,
                    MoTa = tk.MoTa,

                    // ===== Thumbnail =====
                    ThumbnailUrl = _mediaService.GetQueryable()
                        .Where(m => !m.IsDeleted
                                 && m.EntityId == tk.Id)
                        .OrderBy(m => m.SortOrder)
                        .Select(m => m.Url)
                        .FirstOrDefault()
                })
                .ToListAsync();
        }

        public async Task<bool> ExistsByCodeAsync(string code)
        {
            return await GetQueryable()
                .AsNoTracking()
                .AnyAsync(x => !x.IsDeleted && x.Code == code);
        }
    }
}