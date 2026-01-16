using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using N.Api.Dto;
using N.Api.Hellper;
using N.Api.Hubs;
using N.Model.Entities;
using N.Service.AppUserService;
using N.Service.Common;
using N.Service.Constant;
using N.Service.Core.Mapper;
using N.Service.DonHangChiTietService;
using N.Service.DonHangService;
using N.Service.DonHangService.Dto;
using N.Service.DonHangService.Request;
using N.Service.LogGiaoDichService;
using N.Service.NotificationService;
using N.Service.TaiKhoanService;
using N.Service.TaiKhoanService.Dto;
using N.Service.TaiKhoanService.Request;
using System.Web;

namespace N.Controllers
{
    [Route("api/[controller]")]
    public class DonHangController : HinetController
    {
        private readonly IDonHangService _donHangService;
        private readonly ITaiKhoanService _taiKhoanService;
        private readonly IDonHangChiTietService _donHangChiTietService;
        private readonly IMapper _mapper;
        private readonly ILogger<DonHangController> _logger;
        private readonly IConfiguration _configuration;
        private readonly IHubContext<NotificationHub> _hubContext;
        private readonly IAppUserService _appUserService;
        private readonly INotificationService _notificationService;
        private readonly ILogGiaoDichService _logGiaoDichService;
        private readonly N.Service.AgencyService.IAgencyService _agencyService;
        private const int GIU_CHO_TIMEOUT_PHUT = 2;

        public DonHangController(
            IDonHangService DonHangService,
            IMapper mapper,
            ILogger<DonHangController> logger,
            IDonHangChiTietService donHangChiTietService,
            IConfiguration configuration,
            ITaiKhoanService taiKhoanService,
            IHubContext<NotificationHub> hubContext,
            IAppUserService appUserService,
            INotificationService notificationService,
            ILogGiaoDichService logGiaoDichService,
            N.Service.AgencyService.IAgencyService agencyService)
        {
            _donHangService = DonHangService;
            _mapper = mapper;
            _logger = logger;
            _donHangChiTietService = donHangChiTietService;
            _configuration = configuration;
            _taiKhoanService = taiKhoanService;
            _hubContext = hubContext;
            _appUserService = appUserService;
            _notificationService = notificationService;
            _logGiaoDichService = logGiaoDichService;
            _agencyService = agencyService;
        }

        // =================== GET LIST ===================
        [HttpPost("GetList")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<PagedList<DonHangDto>>> GetList(
            [FromBody] DonHangSearchRequest search)
        {
            try
            {
                var result = await _donHangService.GetList(search);
                return DataResponse<PagedList<DonHangDto>>
                    .Success(result, "Lấy danh sách đơn hàng thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetList DonHang error");
                return DataResponse<PagedList<DonHangDto>>
                    .False("Lỗi lấy danh sách đơn hàng", new[] { ex.Message });
            }
        }

        // =================== GET LIST ===================
        [HttpPost("GetByUser")]
        public async Task<DataResponse<PagedList<DonHangDto>>> GetByUser(
            [FromBody] DonHangSearchRequest search)
        {
            try
            {
                search.NguoiMuaId = UserId;
                var result = await _donHangService.GetList(search);
                return DataResponse<PagedList<DonHangDto>>
                    .Success(result, "Lấy danh sách đơn hàng thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetList DonHang error");
                return DataResponse<PagedList<DonHangDto>>
                    .False("Lỗi lấy danh sách đơn hàng", new[] { ex.Message });
            }
        }

        // =================== GET DETAIL ===================
        [HttpGet("GetDetail/{id}")]
        public async Task<DataResponse<DonHangDto>> GetDetail(Guid id)
        {
            try
            {
                var donHang = await _donHangService.GetDetail(id);
                if (donHang == null)
                    return DataResponse<DonHangDto>.False("Không tìm thấy tài khoản");

                return DataResponse<DonHangDto>
                    .Success(donHang, "Lấy chi tiết tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetDetail DonHang error");
                return DataResponse<DonHangDto>
                    .False("Lỗi lấy tài khoản", new[] { ex.Message });
            }
        }

        [HttpGet("GetDetailByMaDonHang/{maDonHang}")]
        public async Task<DataResponse<DonHangDto>> GetDetailByMaDonHang(string maDonHang)
        {
            try
            {
                var donHang = await _donHangService.GetDetailByMaDonHang(maDonHang);
                if (donHang == null)
                    return DataResponse<DonHangDto>.False("Không tìm thấy đơn hàng");

                return DataResponse<DonHangDto>
                    .Success(donHang);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetDetail DonHang error");
                return DataResponse<DonHangDto>
                    .False("Lỗi lấy chi tiết đơn hàng", new[] { ex.Message });
            }
        }

        // =================== CREATE ===================
        [HttpPost("Create")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<DonHangDto>> Create(
            [FromBody] UpsertDonHangRequest request)
        {
            try
            {
                var entity = _mapper.Map<UpsertDonHangRequest, DonHang>(request);

                await _donHangService.CreateAsync(entity);

                var dto = _mapper.Map<DonHang, DonHangDto>(entity);

                return DataResponse<DonHangDto>
                    .Success(dto, "Tạo tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Create DonHang error");
                return DataResponse<DonHangDto>
                    .False("Lỗi tạo tài khoản", new[] { ex.Message });
            }
        }

        // =================== UPDATE ===================
        [HttpPut("Update/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<DonHangDto>> Update(
            Guid id,
            [FromBody] UpsertDonHangRequest request)
        {
            try
            {
                var entity = await _donHangService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<DonHangDto>.False("Không tìm thấy tài khoản");

                entity = _mapper.Map(request, entity);

                await _donHangService.UpdateAsync(entity);

                var dto = _mapper.Map<DonHang, DonHangDto>(entity);

                return DataResponse<DonHangDto>
                    .Success(dto, "Cập nhật tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Update DonHang error");
                return DataResponse<DonHangDto>
                    .False("Lỗi cập nhật tài khoản", new[] { ex.Message });
            }
        }

        // =================== DELETE ===================
        [HttpDelete("Delete/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<bool>> Delete(Guid id)
        {
            try
            {
                var entity = await _donHangService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<bool>.False("Không tìm thấy tài khoản");

                await _donHangService.DeleteAsync(entity);

                return DataResponse<bool>
                    .Success(true, "Xóa tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Delete DonHang error");
                return DataResponse<bool>
                    .False("Lỗi xóa tài khoản", new[] { ex.Message });
            }
        }

        [HttpPost("TaoGiaoDichNapTien")]
        public async Task<DataResponse<DonHangDto>> TaoGiaoDichNapTien(
    UpsertDonHangRequest req)
        {
            if (req.SoTien <= 0)
                return DataResponse<DonHangDto>.False("Số tiền không hợp lệ");
            var user = await _appUserService.GetByIdAsync(UserId);

            var donHang = new DonHang
            {
                NguoiMuaId = UserId.GetValueOrDefault(),
                LoaiGiaoDich = LoaiGiaoDichConstant.NAP_TIEN,
                TrangThai = TrangThaiDonHangConstant.CHO_THANH_TOAN,
                TongTien = req.SoTien,
                PhuongThucThanhToan = req.PhuongThucThanhToan,
                NguoiMuaTen = user?.Name,
                NguoiMuaTaiKhoan = user?.UserName,
            };

            await _donHangService.CreateAsync(donHang);

            donHang.MaDonHang = await _donHangService.GenerateMaDonHangAsync();
            await _donHangService.UpdateAsync(donHang);

            var dto = _mapper.Map<DonHang, DonHangDto>(donHang);

            return DataResponse<DonHangDto>.Success(dto);
        }

        [HttpPost("TaoGiaoDichMuaTaiKhoan")]
        public async Task<DataResponse<DonHangDto>> TaoGiaoDichMuaTaiKhoan(UpsertDonHangRequest req)
        {
            //Kiểm tra thanh toán trước khi tiếp tục tạo mã
            var soDonDangCho = await _donHangService.SoDonDangCho(UserId.GetValueOrDefault());

            if (soDonDangCho >= 1)
            {
                return DataResponse<DonHangDto>.False(
                    "Bạn đang có đơn chờ thanh toán, vui lòng hoàn tất hoặc đợi hết hạn"
                );
            }

            var now = DateTime.Now;
            var expireTime = now.AddMinutes(-GIU_CHO_TIMEOUT_PHUT);

            // 1. Load tài khoản
            var taiKhoans = await _taiKhoanService.GetByIdsAsync(req.TaiKhoanIds);

            if (!taiKhoans.Any())
                return DataResponse<DonHangDto>.False("Không có tài khoản hợp lệ");

            // 2. Check trạng thái + timeout giữ chỗ
            foreach (var tk in taiKhoans)
            {
                if (tk.TrangThai == TrangThaiTaiKhoanConstant.DA_BAN)
                    return DataResponse<DonHangDto>.False("Có tài khoản đã được bán");

                if (tk.TrangThai == TrangThaiTaiKhoanConstant.DANG_GIU_CHO &&
                    tk.ThoiDiemGiuCho >= expireTime)
                {
                    return DataResponse<DonHangDto>.False("Có tài khoản đang được người khác thanh toán");
                }

                // Giữ chỗ hết hạn → mở lại
                if (tk.TrangThai == TrangThaiTaiKhoanConstant.DANG_GIU_CHO &&
                    tk.ThoiDiemGiuCho < expireTime)
                {
                    tk.TrangThai = TrangThaiTaiKhoanConstant.DANG_BAN;
                    tk.ThoiDiemGiuCho = null;
                    tk.DonHangGiuChoId = null;
                }
            }

            // 3. Tính tiền
            var tongTien = taiKhoans.Sum(x => x.GiaKhuyenMai ?? x.GiaGoc);

            // 4. Tạo đơn hàng
            var user = await _appUserService.GetByIdAsync(UserId);
            var rdMaDonHang = await _donHangService.GenerateMaDonHangAsync();

            var donHang = new DonHang
            {
                NguoiMuaId = UserId.GetValueOrDefault(),
                LoaiGiaoDich = LoaiGiaoDichConstant.MUA_TAI_KHOAN,
                TrangThai = TrangThaiDonHangConstant.CHO_THANH_TOAN,
                PhuongThucThanhToan = req.PhuongThucThanhToan,
                TongTien = -tongTien,
                NguoiMuaTen = user?.Name,
                NguoiMuaTaiKhoan = user?.UserName,
                MaDonHang = rdMaDonHang,
                QrUrl = VietQrHelper.BuildQrUrl(_configuration, tongTien, rdMaDonHang),
                ExpireAt = now.AddMinutes(GIU_CHO_TIMEOUT_PHUT),
                ReferralCode = req.ReferralCode
            };

            await _donHangService.CreateAsync(donHang);

            var check = await KiemTraGiaoDich(donHang);
            if (!check.Status)
            {
                return DataResponse<DonHangDto>.False(check.Message);
            }

            // 5. GIỮ CHỖ tài khoản (gắn với đơn)
            foreach (var tk in taiKhoans)
            {
                tk.TrangThai = TrangThaiTaiKhoanConstant.DANG_GIU_CHO;
                tk.ThoiDiemGiuCho = now;
                tk.DonHangGiuChoId = donHang.Id;
            }
            try
            {
                await _taiKhoanService.UpdateAsync(taiKhoans);
            }
            catch (Exception ex)
            {
            }

            // 6. Lưu chi tiết đơn
            foreach (var tk in taiKhoans)
            {
                await _donHangChiTietService.CreateAsync(new DonHangChiTiet
                {
                    DonHangId = donHang.Id,
                    TaiKhoanId = tk.Id,
                    Gia = tk.GiaKhuyenMai ?? tk.GiaGoc,
                    TaiKhoanCode = tk.Code,
                });
            }

            // 7. Sinh QR
            var dto = _mapper.Map<DonHang, DonHangDto>(donHang);

            return DataResponse<DonHangDto>.Success(dto);
        }

        [HttpPost("SePayCallback")]
        //[AllowAnonymous]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> SePayCallback([FromBody] SePayTransaction transaction)
        {
            try
            {
                // 1️⃣ Validate API Key
                var apiKey = _configuration["AuthSetting:SePayApiKey"];
                var header = Request.Headers["Authorization"].ToString();

                if (string.IsNullOrEmpty(header) ||
                    !header.StartsWith("Apikey ") ||
                    header.Substring(7) != apiKey)
                {
                    return Unauthorized();
                }

                // 2️⃣ Tìm đơn hàng
                var donHang = await _donHangService.GetByMaDonHang(transaction.Code);
                if (donHang == null)
                {
                    return Ok("Không tìm thấy đơn hàng, bỏ qua callback");
                }

                // 3️⃣ Idempotency – đã thanh toán rồi thì bỏ qua
                if (donHang.TrangThai == TrangThaiDonHangConstant.DA_THANH_TOAN)
                {
                    return Ok("Đơn hàng đã được thanh toán trước đó");
                }

                // 4️⃣ Check số tiền
                if (transaction.TransferAmount < donHang.TongTien)
                {
                    await _logGiaoDichService.CreateGiaoDichLogAsync(
                        maGiaoDich: donHang.MaDonHang!,
                        maGiaoDichSePay: transaction.Id.ToString(),
                        loaiGiaoDich: LoaiGiaoDichSePayConstant.DON_HANG,
                        hanhDong: "CALLBACK",
                        ketQuaXuLy: "FAIL",
                        soTien: transaction.TransferAmount,
                        noiDung: "Số tiền chuyển không đủ",
                        rawCallback: transaction
                    );

                    return Ok("Số tiền chuyển không đủ, không xử lý đơn");
                }

                // 5️⃣ Kiểm tra thời gian cho phép cứu đơn
                var timeout = _configuration.GetValue<int>(
                    "DonHangSetting:GiuChoTimeoutPhut", 2);

                var grace = _configuration.GetValue<int>(
                    "DonHangSetting:CallbackGracePhut", 1);

                var maxAliveTime = TimeSpan.FromMinutes(timeout + grace);
                var orderAliveTime = DateTime.Now - donHang.CreatedDate;

                if (orderAliveTime > maxAliveTime)
                {
                    // ❌ Quá hạn hoàn toàn – không cứu
                    await _logGiaoDichService.CreateGiaoDichLogAsync(
                        maGiaoDich: donHang.MaDonHang!,
                        maGiaoDichSePay: transaction.Id.ToString(),
                        loaiGiaoDich: LoaiGiaoDichSePayConstant.DON_HANG,
                        hanhDong: "CALLBACK",
                        ketQuaXuLy: "FAIL",
                        noiDung: "Callback đến quá hạn, không thể cứu đơn",
                        rawCallback: transaction
                    );

                    return Ok("Callback đến quá hạn, không thể cứu đơn");
                }

                // 6️⃣ 🚑 CỨU ĐƠN (CHO_THANH_TOAN hoặc DA_HUY)
                if (donHang.TrangThai == TrangThaiDonHangConstant.CHO_THANH_TOAN ||
                    donHang.TrangThai == TrangThaiDonHangConstant.DA_HUY)
                {
                    _logger.LogWarning(
                        "Revive order {MaDonHang} by SePay callback",
                        donHang.MaDonHang
                    );

                    donHang.TrangThai = TrangThaiDonHangConstant.DA_THANH_TOAN;
                    donHang.ThoiDiemThanhToan = DateTime.Now;
                    donHang.MaGiaoDich = transaction.Id.ToString();

                    await _donHangService.UpdateAsync(donHang);

                    // 7️⃣ Xử lý hậu thanh toán
                    await XuLySauKhiThanhToan(donHang);

                    // 8️⃣ Log thành công
                    await _logGiaoDichService.CreateGiaoDichLogAsync(
                        maGiaoDich: donHang.MaDonHang!,
                        maGiaoDichSePay: transaction.Id.ToString(),
                        loaiGiaoDich: LoaiGiaoDichSePayConstant.DON_HANG,
                        hanhDong: "CALLBACK",
                        ketQuaXuLy: "SUCCESS",
                        soTien: transaction.TransferAmount,
                        thoiDiemThanhToan: DateTime.Now,
                        noiDung: "Thanh toán & cứu đơn thành công",
                        rawCallback: transaction
                    );
                }

                return Ok("Thanh toán thành công");
            }
            catch (Exception ex)
            {
                await _logGiaoDichService.CreateGiaoDichLogAsync(
                    maGiaoDich: transaction.Content ?? "UNKNOWN",
                    maGiaoDichSePay: transaction.Id.ToString(),
                    loaiGiaoDich: LoaiGiaoDichSePayConstant.DON_HANG,
                    hanhDong: "CALLBACK",
                    ketQuaXuLy: "FAIL",
                    noiDung: "Exception khi xử lý callback",
                    rawCallback: transaction,
                    loiXuLy: ex.Message
                );

                return Ok(ex.Message);
            }
        }

        [Authorize(Roles = "Admin")]
        private async Task XuLySauKhiThanhToan(DonHang donHang)
        {
            if (donHang.LoaiGiaoDich.Equals(
                        LoaiGiaoDichConstant.MUA_TAI_KHOAN,
                        StringComparison.OrdinalIgnoreCase))
            {
                var taiKhoans = await _taiKhoanService.GetByDonHangId(donHang.Id);

                foreach (var tk in taiKhoans)
                {
                    if (tk.DonHangGiuChoId != donHang.Id)
                        continue;

                    tk.TrangThai = TrangThaiTaiKhoanConstant.DA_BAN;
                    tk.NguoiMuaId = donHang.CreatedId;
                    tk.ThoiDiemGiuCho = null;
                    tk.DonHangGiuChoId = null;
                    tk.ThoiDiemBan = DateTime.Now;
                    tk.DaTraThongTin = true;
                }

                await _taiKhoanService.UpdateAsync(taiKhoans);

                _ = _notificationService.SendNotification(
                    toUser: donHang.NguoiMuaId,
                    link: $"/thong-tin-ca-nhan?tab=purchased-account",
                    message: $"Bạn đã thanh toán thành công. Đơn hàng #{donHang.MaDonHang} đang chờ admin xử lý"
                    );

                //await _hubContext.Clients.Group(donHang.CreatedId.ToString())
                //   .SendAsync("ReceiveMessage", $"Giao dịch thành công. Mã giao dịch #{donHang.MaDonHang}");
                await _hubContext.Clients.Group(donHang.CreatedId.ToString())
                    .SendAsync("ReceiveMessage", new
                    {
                        maDonHang = donHang.MaDonHang,
                        soLuongTaiKhoan = taiKhoans.Count
                    });

                // Tính hoa hồng đại lý
                await _agencyService.CalculateCommissionAsync(donHang.Id);
            }
            else
            {
                var user = await _appUserService.GetByIdAsync(UserId);
                if (user != null)
                {
                    user.SoDu += donHang.TongTien;
                    await _appUserService.UpdateAsync(user);
                    _ = _notificationService.SendNotification(
                        toUser: user.Id,
                        link: "/vi-ca-nhan",
                        message: $"Số dư của bạn đã được cập nhật. +{donHang.TongTien:N0} VNĐ vào ví."
                    );
                }
            }
        }

        private async Task<CheckerResult> KiemTraGiaoDich(DonHang donHang)
        {
            if (!donHang.LoaiGiaoDich.Equals(
           LoaiGiaoDichConstant.MUA_TAI_KHOAN,
           StringComparison.OrdinalIgnoreCase))
                return CheckerResult.Success();

            var taiKhoans = await _taiKhoanService.GetByDonHangId(donHang.Id);

            var expireTime = DateTime.Now.AddMinutes(-GIU_CHO_TIMEOUT_PHUT);

            var biChan = taiKhoans
                .Where(x =>
                    x.TrangThai == TrangThaiTaiKhoanConstant.DA_BAN ||
                    (x.TrangThai == TrangThaiTaiKhoanConstant.DANG_GIU_CHO &&
                     x.ThoiDiemGiuCho >= expireTime)
                )
                .Select(x => x.Code)
                .ToList();

            if (biChan.Any())
            {
                return CheckerResult.Error(
                    $"Các tài khoản sau không khả dụng: {string.Join(", ", biChan)}"
                );
            }

            return CheckerResult.Success();
        }

        [HttpPost("GetListTaiKhoanDaMua")]
        public async Task<DataResponse<PagedList<TaiKhoanDto>>> GetListTaiKhoanDaMua(TaiKhoanSearchRequest search)
        {
            try
            {
                search.NguoiMuaId = UserId;
                var result = await _taiKhoanService.GetListForUser(search);
                return DataResponse<PagedList<TaiKhoanDto>>
                    .Success(result, "Lấy danh sách tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetList TaiKhoan error");
                return DataResponse<PagedList<TaiKhoanDto>>
                    .False("Lỗi lấy danh sách tài khoản", new[] { ex.Message });
            }
        }

        [HttpPost("HuyThanhToan/{id}")]
        public async Task<DataResponse<bool>> HuyThanhToan(Guid id)
        {
            try
            {
                var donHang = await _donHangService.GetByIdAsync(id);

                if (donHang == null)
                    return DataResponse<bool>.False("Không tìm thấy đơn hàng");

                if (donHang.TrangThai != TrangThaiDonHangConstant.CHO_THANH_TOAN)
                {
                    return DataResponse<bool>.False(
                        "Đơn hàng không thể huỷ ở trạng thái hiện tại"
                    );
                }

                if (donHang.NguoiMuaId != UserId)
                {
                    return DataResponse<bool>.False("Bạn không có quyền huỷ đơn này");
                }

                donHang.TrangThai = TrangThaiDonHangConstant.DA_HUY;
                donHang.GhiChu = "Người dùng huỷ thanh toán";

                await _donHangService.UpdateAsync(donHang);

                // 2️⃣ Mở giữ chỗ tài khoản (nếu là mua acc)
                if (donHang.LoaiGiaoDich == LoaiGiaoDichConstant.MUA_TAI_KHOAN)
                {
                    var taiKhoans = await _taiKhoanService.GetByDonHangId(donHang.Id);

                    foreach (var tk in taiKhoans)
                    {
                        if (tk.TrangThai == TrangThaiTaiKhoanConstant.DANG_GIU_CHO &&
                            tk.DonHangGiuChoId == donHang.Id)
                        {
                            tk.TrangThai = TrangThaiTaiKhoanConstant.DANG_BAN;
                            tk.ThoiDiemGiuCho = null;
                            tk.DonHangGiuChoId = null;
                        }
                    }

                    await _taiKhoanService.UpdateAsync(taiKhoans);
                }

                return DataResponse<bool>.Success(true, "Huỷ thanh toán thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "HuyThanhToan error");
                return DataResponse<bool>.False(
                    "Lỗi khi huỷ thanh toán",
                    new[] { ex.Message }
                );
            }
        }

        [HttpPost("HoanThanh/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<bool>> HoanThanh(Guid id)
        {
            try
            {
                var donHang = await _donHangService.GetByIdAsync(id);

                if (donHang == null)
                    return DataResponse<bool>.False("Không tìm thấy đơn hàng");

                if (donHang.TrangThai != TrangThaiDonHangConstant.DA_THANH_TOAN)
                {
                    return DataResponse<bool>.False(
                        "Đơn hàng không thể hoàn thành ở trạng thái hiện tại"
                    );
                }

                donHang.TrangThai = TrangThaiDonHangConstant.HOAN_THANH;
                donHang.GhiChu = "Hoàn thành đơn hàng";
                await _donHangService.UpdateAsync(donHang);

                //Cập nhật đơn hàng
                var taiKhoans = await _taiKhoanService.GetByDonHangId(donHang.Id);

                foreach (var tk in taiKhoans)
                {
                    if (tk.DonHangGiuChoId != donHang.Id)
                        continue;
                    tk.DaTraThongTin = true;
                }

                await _taiKhoanService.UpdateAsync(taiKhoans);

                return DataResponse<bool>.Success(true, $"Hoàn thành đơn hàng #{donHang.MaDonHang} thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Thanhtoan error");
                return DataResponse<bool>.False(
                    "Lỗi khi hoàn thành đơn hàng",
                    new[] { ex.Message }
                );
            }
        }

        [HttpPost("FakeThanhToanThanhCong/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<string>> FakeThanhToanThanhCong(Guid id)
        {
            try
            {
                var donHang = await _donHangService.GetByIdAsync(id);
                if (donHang == null)
                    return DataResponse<string>.False("Không tìm thấy đơn hàng");

                if (donHang.TrangThai != TrangThaiDonHangConstant.CHO_THANH_TOAN)
                    return DataResponse<string>.False("Đơn hàng không ở trạng thái chờ thanh toán");

                // Fake thanh toán
                donHang.TrangThai = TrangThaiDonHangConstant.DA_THANH_TOAN;
                donHang.ThoiDiemThanhToan = DateTime.Now;
                donHang.MaGiaoDich = "FAKE_" + Guid.NewGuid().ToString("N");

                await _donHangService.UpdateAsync(donHang);

                // Xử lý sau thanh toán (mua tài khoản)
                await XuLySauKhiThanhToan(donHang);

                //await _hubContext.Clients.Group(donHang.CreatedId.ToString())
                //    .SendAsync("ReceiveMessage", $"Giao dịch thành công. Mã giao dịch #{donHang.MaDonHang}");

                await _hubContext.Clients.Group(donHang.CreatedId.ToString())
                    .SendAsync("ReceiveMessage", new
                    {
                        maDonHang = donHang.MaDonHang,
                        soLuongTaiKhoan = 2
                    });

                return DataResponse<string>.Success("Fake thanh toán thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "FakeThanhToanThanhCong error");
                return DataResponse<string>.False("Lỗi fake thanh toán", new[] { ex.Message });
            }
        }

        private async Task MoGiuChoHetHan()
        {
            var expireTime = DateTime.Now.AddMinutes(-GIU_CHO_TIMEOUT_PHUT);

            var accs = _taiKhoanService.GetQueryable().Where(x =>
                x.TrangThai == TrangThaiTaiKhoanConstant.DANG_GIU_CHO &&
                x.ThoiDiemGiuCho < expireTime
            );

            foreach (var acc in accs)
            {
                acc.TrangThai = TrangThaiTaiKhoanConstant.DANG_BAN;
                acc.ThoiDiemGiuCho = null;
                acc.DonHangGiuChoId = null;
            }

            await _taiKhoanService.UpdateAsync(accs);
        }
    }
}