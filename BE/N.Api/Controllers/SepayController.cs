using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using N.Api.Dto;
using N.Api.Hubs;
using N.Model.Entities;
using N.Service.AppUserService;
using N.Service.Common;
using N.Service.Constant;
using N.Service.Core.Mapper;
using N.Service.DonHangChiTietService;
using N.Service.DonHangService;
using N.Service.DonHangService.Dto;
using N.Service.GameService;
using N.Service.GameService.Dto;
using N.Service.GameService.Request;
using N.Service.GiaoDichTrungGianService;
using N.Service.LogGiaoDichService;
using N.Service.MediaService;
using N.Service.NotificationService;
using N.Service.TaiKhoanService;

namespace N.Controllers
{
    [Route("api/[controller]")]
    public class SepayController : HinetController
    {
        private readonly IMapper _mapper;
        private readonly ILogger<AccountController> _logger;
        private readonly IConfiguration _configuration; 
        private readonly IDonHangService _donHangService;
        private readonly IGiaoDichTrungGianService _giaoDichTrungGianService;
        private readonly ILogGiaoDichService _logGiaoDichService;
        private readonly ITaiKhoanService _taiKhoanService;
        private readonly IDonHangChiTietService _donHangChiTietService;
        private readonly IHubContext<NotificationHub> _hubContext;
        private readonly IAppUserService _appUserService;
        private readonly INotificationService _notificationService;

        public SepayController(IMapper mapper, ILogger<AccountController> logger,
            IConfiguration configuration, IDonHangService donHangService,
            IGiaoDichTrungGianService giaoDichTrungGianService, ILogGiaoDichService logGiaoDichService, ITaiKhoanService taiKhoanService, IDonHangChiTietService donHangChiTietService, IHubContext<NotificationHub> hubContext, IAppUserService appUserService, INotificationService notificationService)
        {
            _mapper = mapper;
            _logger = logger;
            _configuration = configuration;
            _donHangService = donHangService;
            _giaoDichTrungGianService = giaoDichTrungGianService;
            _logGiaoDichService = logGiaoDichService;
            _taiKhoanService = taiKhoanService;
            _donHangChiTietService = donHangChiTietService;
            _hubContext = hubContext;
            _appUserService = appUserService;
            _notificationService = notificationService;
        }

        [HttpPost("Callback")]
        [AllowAnonymous]
        public async Task<IActionResult> Callback([FromBody] SePayTransaction transaction)
        {
            // Validate API key
            var apiKey = _configuration["AuthSetting:SePayApiKey"];
            var header = Request.Headers["Authorization"].ToString();

            if (string.IsNullOrEmpty(header) ||
                !header.StartsWith("Apikey ") ||
                header.Substring(7) != apiKey)
            {
                return Unauthorized("API Key không hợp lệ");
            }

            if (string.IsNullOrEmpty(transaction.Code))
            {
                return Ok("Không có mã thanh toán, bỏ qua");
            }

            // Xử lý chuyển khoản mua acc
            if (transaction.Code.StartsWith("SEVQR"))
            {
                try
                {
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

            // Xử lý giao dịch trung gian
            if (transaction.Code.StartsWith("GDTG"))
            {
                try
                {
                    // Tìm giao dịch trung gian
                    var gDTG = await _giaoDichTrungGianService.GetByMaGiaoDich(transaction.Code);
                    if (gDTG == null)
                    {
                        _ = _logGiaoDichService.CreateGiaoDichLogAsync(
                            maGiaoDich: transaction.Content ?? "UNKNOWN",
                            maGiaoDichSePay: transaction.Id.ToString(),
                            loaiGiaoDich: LoaiGiaoDichSePayConstant.GDTG,
                            hanhDong: "CALLBACK",
                            ketQuaXuLy: "FAIL",
                            noiDung: "Không tìm thấy giao dịch trung gian",
                            rawCallback: transaction
                        );

                        return Ok("Không tìm thấy giao dịch trung gian");
                    }

                    // Đã xử lý
                    if (gDTG.TrangThaiGiaoDich != TrangThaiGDTGConstant.MOI_TAO)
                    {
                        _ = _logGiaoDichService.CreateGiaoDichLogAsync(
                            maGiaoDich: gDTG.MaGiaoDich!,
                            maGiaoDichSePay: transaction.Id.ToString(),
                            loaiGiaoDich: LoaiGiaoDichSePayConstant.GDTG,
                            hanhDong: "CALLBACK",
                            ketQuaXuLy: "FAIL",
                            noiDung: "Giao dịch đã được xử lý trước đó",
                            rawCallback: transaction
                        );

                        return Ok("Giao dịch đã được xử lý trước đó");
                    }

                    // Sai số tiền
                    if (transaction.TransferAmount < gDTG.TongTien)
                    {
                        var noiDung =
                            $"Số tiền chuyển không đủ. Đã chuyển: {transaction.TransferAmount:N0}, " +
                            $"Cần thanh toán: {gDTG.TongTien:N0}";

                        _ = _logGiaoDichService.CreateGiaoDichLogAsync(
                            maGiaoDich: gDTG.MaGiaoDich!,
                            maGiaoDichSePay: transaction.Id.ToString(),
                            loaiGiaoDich: LoaiGiaoDichSePayConstant.GDTG,
                            hanhDong: "CALLBACK",
                            ketQuaXuLy: "FAIL",
                            soTien: transaction.TransferAmount,
                            noiDung: noiDung,
                            rawCallback: transaction
                        );

                        return Ok("Số tiền chuyển không đủ");
                    }

                    // Đã thanh toán
                    gDTG.TrangThaiGiaoDich = TrangThaiGDTGConstant.DA_NHAN_TIEN;
                    gDTG.ThoiDiemThanhToan = DateTime.Now;
                    gDTG.MaGiaoDich = transaction.Id.ToString();

                    await _giaoDichTrungGianService.UpdateAsync(gDTG);

                    // Thành công
                    _ = _logGiaoDichService.CreateGiaoDichLogAsync(
                        maGiaoDich: gDTG.MaGiaoDich!,
                        maGiaoDichSePay: transaction.Id.ToString(),
                        loaiGiaoDich: "TrungGian",
                        hanhDong: "CALLBACK",
                        ketQuaXuLy: "SUCCESS",
                        soTien: transaction.TransferAmount,
                        thoiDiemThanhToan: DateTime.Now,
                        noiDung: "Nhận tiền thành công",
                        rawCallback: transaction
                    );

                    return Ok("Nhận tiền thành công");
                }
                catch (Exception ex)
                {
                    // Log exception hệ thống
                    _ = _logGiaoDichService.CreateGiaoDichLogAsync(
                        maGiaoDich: transaction.Content ?? "UNKNOWN",
                        maGiaoDichSePay: transaction.Id.ToString(),
                        loaiGiaoDich: "TrungGian",
                        hanhDong: "CALLBACK",
                        ketQuaXuLy: "FAIL",
                        noiDung: "Exception khi xử lý callback",
                        rawCallback: transaction,
                        loiXuLy: ex.Message
                    );

                    return Ok(ex.Message);
                }
            }

            //Không xác định giao dịch
            return Ok("Không xác định loại giao dịch");
        }

        //Xử lý đối với đơn hàng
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
    }
}