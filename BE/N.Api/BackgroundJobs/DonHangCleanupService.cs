using Microsoft.EntityFrameworkCore;
using N.Service.Constant;
using N.Service.DonHangService;
using N.Service.TaiKhoanService;

namespace N.Api.BackgroundJobs
{
    public class DonHangCleanupService : BackgroundService
    {
        private readonly IServiceScopeFactory _scopeFactory;
        private readonly IConfiguration _config;
        private readonly ILogger<DonHangCleanupService> _logger;

        public DonHangCleanupService(
            IServiceScopeFactory scopeFactory,
            IConfiguration config,
            ILogger<DonHangCleanupService> logger)
        {
            _scopeFactory = scopeFactory;
            _config = config;
            _logger = logger;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            _logger.LogInformation("DonHangCleanupService started");

            while (!stoppingToken.IsCancellationRequested)
            {
                try
                {
                    await XuLyDonHangHetHan(stoppingToken);
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "DonHangCleanupService error");
                }

                await Task.Delay(TimeSpan.FromMinutes(1), stoppingToken);
            }
        }

        private async Task XuLyDonHangHetHan(CancellationToken ct)
        {
            using var scope = _scopeFactory.CreateScope();

            var donHangService = scope.ServiceProvider.GetRequiredService<IDonHangService>();
            var taiKhoanService = scope.ServiceProvider.GetRequiredService<ITaiKhoanService>();

            var timeout = _config.GetValue<int>(
                "DonHangSetting:GiuChoTimeoutPhut",
                2
            );

            var expireTime = DateTime.Now.AddMinutes(-timeout).AddSeconds(-30);


            // 1️⃣ Lấy danh sách đơn CHỜ THANH TOÁN đã hết hạn
            var donHetHan = await donHangService.GetQueryable()
                .Where(x =>
                    x.TrangThai == TrangThaiDonHangConstant.CHO_THANH_TOAN &&
                    x.CreatedDate < expireTime && x.ThoiDiemThanhToan == null
                )
                .ToListAsync(ct);

            if (!donHetHan.Any())
                return;

            var donHangIds = donHetHan.Select(x => x.Id).ToList();

            // 2️⃣ Huỷ đơn hàng (bulk)
            foreach (var don in donHetHan)
            {
                don.TrangThai = TrangThaiDonHangConstant.DA_HUY;
                don.GhiChu = "Hết hạn thanh toán";
            }

            await donHangService.UpdateAsync(donHetHan);

            // 3️⃣ Mở giữ chỗ tài khoản (bulk)
            var accs = await taiKhoanService.GetQueryable()
                .Where(x =>
                    x.TrangThai == TrangThaiTaiKhoanConstant.DANG_GIU_CHO &&
                    x.DonHangGiuChoId != null &&
                    donHangIds.Contains(x.DonHangGiuChoId.Value)
                )
                .ToListAsync(ct);

            foreach (var acc in accs)
            {
                acc.TrangThai = TrangThaiTaiKhoanConstant.DANG_BAN;
                acc.ThoiDiemGiuCho = null;
                acc.DonHangGiuChoId = null;
            }

            if (accs.Any())
            {
                await taiKhoanService.UpdateAsync(accs);
            }

            // 4️⃣ Log
            _logger.LogInformation(
                "Cleanup done: {DonCount} don hang, {AccCount} tai khoan duoc mo giu cho",
                donHetHan.Count,
                accs.Count
            );
        }
    }
}