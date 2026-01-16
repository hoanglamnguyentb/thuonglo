using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using N.Api.Dto;
using N.Api.Hellper;
using N.Api.Hubs;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Constant;
using N.Service.Core.Mapper;
using N.Service.DonHangService.Dto;
using N.Service.GiaoDichTrungGianService;
using N.Service.GiaoDichTrungGianService.Dto;
using N.Service.GiaoDichTrungGianService.Request;
using N.Service.LogGiaoDichService;
using SixLabors.ImageSharp;
using SixLabors.ImageSharp.Processing;
using SixLabors.ImageSharp.Formats.Png;

namespace N.Controllers
{
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class GiaoDichTrungGianController : HinetController
    {
        private readonly IGiaoDichTrungGianService _GiaoDichTrungGianService;
        private readonly IMapper _mapper;
        private readonly ILogger<GiaoDichTrungGianController> _logger;
        private readonly ILogGiaoDichService _logGiaoDichService;
        private readonly IConfiguration _configuration;
        private readonly IHubContext<NotificationHub> _hubContext;

        public GiaoDichTrungGianController(
            IGiaoDichTrungGianService GiaoDichTrungGianService,
            IMapper mapper,
            ILogger<GiaoDichTrungGianController> logger,
            IConfiguration configuration,
            IHubContext<NotificationHub> hubContext,
            ILogGiaoDichService logGiaoDichService)
        {
            _GiaoDichTrungGianService = GiaoDichTrungGianService;
            _mapper = mapper;
            _logger = logger;
            _configuration = configuration;
            _hubContext = hubContext;
            _logGiaoDichService = logGiaoDichService;
        }

        // =================== GET LIST ===================
        [HttpPost("GetList")]
        [AllowAnonymous]
        public async Task<DataResponse<PagedList<GiaoDichTrungGianDto>>> GetList(
            [FromBody] GiaoDichTrungGianSearchRequest search)
        {
            try
            {
                var result = await _GiaoDichTrungGianService.GetList(search);
                return DataResponse<PagedList<GiaoDichTrungGianDto>>
                    .Success(result, "Lấy danh sách giao dịch trung gian thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetList GiaoDichTrungGian error");
                return DataResponse<PagedList<GiaoDichTrungGianDto>>
                    .False("Lỗi lấy danh sách giao dịch trung gian", new[] { ex.Message });
            }
        }

        // =================== GET DETAIL ===================
        [HttpGet("GetDetail/{id}")]
        public async Task<DataResponse<GiaoDichTrungGianDto>> GetDetail(Guid id)
        {
            try
            {
                var GiaoDichTrungGian = await _GiaoDichTrungGianService.GetDetail(id);
                if (GiaoDichTrungGian == null)
                    return DataResponse<GiaoDichTrungGianDto>.False("Không tìm thấy giao dịch trung gian");

                return DataResponse<GiaoDichTrungGianDto>
                    .Success(GiaoDichTrungGian, "Lấy chi tiết giao dịch trung gian thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetDetail GiaoDichTrungGian error");
                return DataResponse<GiaoDichTrungGianDto>
                    .False("Lỗi lấy giao dịch trung gian", new[] { ex.Message });
            }
        }

        // =================== CREATE ===================
        [HttpPost("Create")]
        public async Task<DataResponse<GiaoDichTrungGianDto>> Create(
            [FromBody] UpsertGiaoDichTrungGianRequest request)
        {
            try
            {
                var entity = _mapper.Map<UpsertGiaoDichTrungGianRequest, GiaoDichTrungGian>(request);

                var transactionCodeRd = await GenerateUniqueTransactionCode(8);

                entity.MaGiaoDich = $"GDTG{transactionCodeRd}";
                entity.NoiDungChuyenKhoan = $"GDTG{transactionCodeRd}";
                entity.QrUrl = VietQrHelper.BuildQrUrl(_configuration, (decimal)entity.TongTien!, entity.MaGiaoDich);
                entity.TenNganHang = _configuration["BankAccountSetting:BankName"];
                entity.SoTaiKhoan = _configuration["BankAccountSetting:AccountNo"];
                entity.ChuTaiKhoan = _configuration["BankAccountSetting:AccountName"];

                await UpdateFacebookInfoForBenMua(entity, null);
                await UpdateFacebookInfoForBenBan(entity, null);

                await _GiaoDichTrungGianService.CreateAsync(entity);

                var dto = _mapper.Map<GiaoDichTrungGian, GiaoDichTrungGianDto>(entity);

                return DataResponse<GiaoDichTrungGianDto>
                    .Success(dto, "Tạo giao dịch trung gian thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Create GiaoDichTrungGian error");
                return DataResponse<GiaoDichTrungGianDto>
                    .False("Lỗi tạo giao dịch trung gian", new[] { ex.Message });
            }
        }

        [HttpPost("FacebookProfileTestResponse")]
        [AllowAnonymous]
        public async Task<DataResponse<FacebookProfileTestResponse>> TestFacebookProfile(
    [FromBody] FacebookProfileTestRequest request)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(request.FacebookUrl))
                {
                    return DataResponse<FacebookProfileTestResponse>
                        .False("FacebookUrl không được để trống");
                }

                var info = await FacebookHelper
                    .GetProfileInfoAsync(request.FacebookUrl);

                var response = new FacebookProfileTestResponse
                {
                    Uid = info?.Uid,
                    AssociatedPageId = info?.AssociatedPageId
                };

                return DataResponse<FacebookProfileTestResponse>
                    .Success(response, "Lấy thông tin Facebook thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Test Facebook profile error");

                return DataResponse<FacebookProfileTestResponse>
                    .False("Lỗi khi test Facebook profile", new[] { ex.Message });
            }
        }

        // =================== UPDATE ===================
        [HttpPut("Update/{id}")]
        public async Task<DataResponse<GiaoDichTrungGianDto>> Update(
            Guid id,
            [FromBody] UpsertGiaoDichTrungGianRequest request)
        {
            try
            {
                var entity = await _GiaoDichTrungGianService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<GiaoDichTrungGianDto>
                        .False("Không tìm thấy giao dịch trung gian");

                var oldFacebookBenMua = entity.FacebookBenMua;
                var oldFacebookBenBan = entity.FacebookBenBan;

                entity = _mapper.Map(request, entity);

                entity.QrUrl = VietQrHelper.BuildQrUrl(
                    _configuration,
                    (decimal)entity.TongTien!,
                    entity.MaGiaoDich);


                await UpdateFacebookInfoForBenMua(entity, oldFacebookBenMua);
                await UpdateFacebookInfoForBenBan(entity, oldFacebookBenBan);

                await _GiaoDichTrungGianService.UpdateAsync(entity);

                var dto = _mapper.Map<GiaoDichTrungGian, GiaoDichTrungGianDto>(entity);

                return DataResponse<GiaoDichTrungGianDto>
                    .Success(dto, "Cập nhật giao dịch trung gian thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Update GiaoDichTrungGian error");
                return DataResponse<GiaoDichTrungGianDto>
                    .False("Lỗi cập nhật giao dịch trung gian", new[] { ex.Message });
            }

        }

        // =================== DELETE ===================
        [HttpDelete("Delete/{id}")]
        public async Task<DataResponse<bool>> Delete(Guid id)
        {
            try
            {
                var entity = await _GiaoDichTrungGianService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<bool>.False("Không tìm thấy giao dịch trung gian");

                await _GiaoDichTrungGianService.DeleteAsync(entity);

                return DataResponse<bool>
                    .Success(true, "Xóa giao dịch trung gian thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Delete GiaoDichTrungGian error");
                return DataResponse<bool>
                    .False("Lỗi xóa giao dịch trung gian", new[] { ex.Message });
            }
        }

        [HttpPost("SePayCallback")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> SePayCallback([FromBody] SePayTransaction transaction)
        {
            try
            {
                var sePayApiKey = _configuration["AuthSetting:SePayApiKey"];
                var header = Request.Headers["Authorization"].ToString();

                // Sai API key
                if (string.IsNullOrEmpty(header) || !header.StartsWith("Apikey ") || header.Substring(7) != sePayApiKey)
                {
                    _ = _logGiaoDichService.CreateGiaoDichLogAsync(
                        maGiaoDich: transaction.Content ?? "UNKNOWN",
                        maGiaoDichSePay: transaction.Id.ToString(),
                        loaiGiaoDich: LoaiGiaoDichSePayConstant.GDTG,
                        hanhDong: "CALLBACK",
                        ketQuaXuLy: "FAIL",
                        noiDung: "API Key không hợp lệ",
                        rawCallback: transaction
                    );

                    return Unauthorized();
                }

                // Tìm giao dịch trung gian
                var gDTG = await _GiaoDichTrungGianService.GetByMaGiaoDich(transaction.Code);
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

                await _GiaoDichTrungGianService.UpdateAsync(gDTG);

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


        // =================== Tải mã QR ===================
        [HttpPost("DownloadQR/{id}")]
        public async Task<IActionResult> DownloadQR(Guid id)
        {

            var entity = await _GiaoDichTrungGianService.GetByIdAsync(id);

            // 1. Build URL VietQR
            var qrUrl = VietQrHelper.BuildQrUrl(
                _configuration,
                (decimal)entity.TongTien,
                entity.MaGiaoDich
            );

            // 2. Tải ảnh QR
            using var httpClient = new HttpClient();
            var qrBytes = await httpClient.GetByteArrayAsync(qrUrl);

            using var qrImage = Image.Load(qrBytes);

            // 3. Load logo
            var logoPath = Path.Combine(Directory.GetCurrentDirectory(),
                                        "wwwroot/uploads/brandLogo/qr-logo.png");

            using var logo = Image.Load(logoPath);

            // 4. Resize logo (20% QR)
            var logoSize = (int)(qrImage.Width * 0.13);
            logo.Mutate(x => x.Resize(logoSize, logoSize));

            // 5. Chèn logo vào giữa QR
            var position = new Point(
                (qrImage.Width - logo.Width) / 2,
                (qrImage.Height - logo.Height) / 2
            );

            qrImage.Mutate(x => x.DrawImage(logo, position, 1f));

            // 6. Xuất file
            using var ms = new MemoryStream();
            qrImage.Save(ms, new PngEncoder());

            var bytes = ms.ToArray();

            return File(
                bytes,
                "image/png",
                $"QR_{entity.MaGiaoDich}.png"
            );
        }

        private async Task<string> GenerateUniqueTransactionCode(int length = 8)
        {
            const int maxRetry = 5;

            for (int i = 0; i < maxRetry; i++)
            {
                var code = CodeGenerator.Generate(length);

                var exists = await _GiaoDichTrungGianService.ExistsByMaGiaoDichAsync(code);
                if (!exists)
                    return code;
            }

            throw new Exception("Không thể sinh mã giao dịch duy nhất");
        }

        [HttpPut("UpdateTrangThai/{id}")]
        public async Task<DataResponse<bool>> UpdateTrangThai(
    Guid id,
    [FromBody] UpdateTrangThaiGiaoDichRequest request)
        {
            try
            {
                var entity = await _GiaoDichTrungGianService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<bool>.False("Không tìm thấy giao dịch");

                if (entity.TrangThaiGiaoDich == TrangThaiGDTGConstant.HOAN_THANH)
                    return DataResponse<bool>.False(
                        "Giao dịch đã hoàn thành, không thể thay đổi trạng thái");

                if (!TrangThaiGDTGConstant.IsValid(request.TrangThaiGiaoDich))
                    return DataResponse<bool>.False("Trạng thái không hợp lệ");

                var oldStatus = entity.TrangThaiGiaoDich;

                entity.TrangThaiGiaoDich = request.TrangThaiGiaoDich;
                entity.GhiChu = request.GhiChu;

                await _GiaoDichTrungGianService.UpdateAsync(entity);

                return DataResponse<bool>.Success(true, "Cập nhật trạng thái thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "UpdateTrangThai GiaoDichTrungGian error");

                return DataResponse<bool>.False(
                    "Lỗi cập nhật trạng thái giao dịch",
                    new[] { ex.Message });
            }
        }

        private async Task UpdateFacebookInfoForBenMua(
    GiaoDichTrungGian entity,
    string? oldFacebookBenMua)
        {
            if (string.IsNullOrWhiteSpace(entity.FacebookBenMua))
            {
                entity.UidBenMua = null;
                entity.AssociatedPageIdBenMua = null;
                entity.AvatarBenMua = null;
                return;
            }

            if (string.Equals(
                oldFacebookBenMua,
                entity.FacebookBenMua,
                StringComparison.OrdinalIgnoreCase))
            {
                return;
            }

            var benMuaInfo = await FacebookHelper
                .GetProfileInfoAsync(entity.FacebookBenMua);

            entity.UidBenMua = benMuaInfo?.Uid;
            entity.AssociatedPageIdBenMua = benMuaInfo?.AssociatedPageId;
            entity.AvatarBenMua = benMuaInfo?.ProfilePicture;
            entity.TenBenMua = benMuaInfo?.DisplayName;

        }


        private async Task UpdateFacebookInfoForBenBan(
    GiaoDichTrungGian entity,
    string? oldFacebookBenBan)
        {
            if (string.IsNullOrWhiteSpace(entity.FacebookBenBan))
            {
                entity.UidBenBan = null;
                entity.AssociatedPageIdBenBan = null;
                entity.AvatarBenBan = null;
                return;
            }

            if (string.Equals(
                oldFacebookBenBan,
                entity.FacebookBenBan,
                StringComparison.OrdinalIgnoreCase))
            {
                return;
            }

            var benBanInfo = await FacebookHelper
                .GetProfileInfoAsync(entity.FacebookBenBan);

            entity.UidBenBan = benBanInfo?.Uid;
            entity.AssociatedPageIdBenBan = benBanInfo?.AssociatedPageId;
            entity.AvatarBenBan = benBanInfo?.ProfilePicture;
            entity.TenBenBan = benBanInfo?.DisplayName;

            //entity.AvatarBenBan = entity.UidBenBan != null
            //    ? $"http://graph.facebook.com/{entity.AssociatedPageIdBenBan}/picture?type=square"
            //    : null;
        }

    }
}