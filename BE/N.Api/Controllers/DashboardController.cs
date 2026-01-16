using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using N.Api.Dto;
using N.Controllers;
using N.Service.Common;
using N.Service.Constant;
using N.Service.Core.Mapper;
using N.Service.DashboardService.Dto;
using N.Service.DonHangService;
using N.Service.DonHangService.Dto;
using N.Service.DonHangService.Request;
using N.Service.GiaoDichTrungGianService;

namespace N.Api.Controllers
{
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class DashboardController : HinetController
    {
        private readonly ILogger<DashboardController> _logger;
        private readonly IMapper _mapper;
        private readonly IDonHangService _donHangService;
        private readonly IGiaoDichTrungGianService _giaoDichTrungGianService;

        public DashboardController(
            ILogger<DashboardController> logger,
            IMapper mapper,
            IDonHangService donHangService,
            IGiaoDichTrungGianService giaoDichTrungGianService)
        {
            _logger = logger;
            _mapper = mapper;
            _donHangService = donHangService;
            _giaoDichTrungGianService = giaoDichTrungGianService;
        }

        [HttpGet]
        [Route("pending-orders")]
        public async Task<DataResponse<PagedList<DonHangDto>>> PendingOrders(int page = 1, string search = "")
        {
            var searchDto = new DonHangSearchRequest
            {
                TrangThai = TrangThaiDonHangConstant.DA_THANH_TOAN,
            };
            var result = await _donHangService.GetList(searchDto);
            return DataResponse<PagedList<DonHangDto>>.Success(result);
        }

        [HttpGet]
        [Route("kpi")]
        public async Task<DataResponse<SummaryDataDto>> KpiCards()
        {
            var now = DateTime.Now.Date;
            var tomorrow = now.AddDays(1);

            var query = _donHangService.GetQueryable().Where(x =>
                x.CreatedDate >= now &&
                x.CreatedDate < tomorrow &&
                x.TrangThai == TrangThaiDonHangConstant.DA_THANH_TOAN || x.TrangThai == TrangThaiDonHangConstant.HOAN_THANH);

            var kpi = new SummaryDataDto
            {
                RevenueToday = query.Sum(x => (decimal?)Math.Abs(x.TongTien)) ?? 0,
                OrderCount = query.Count(),
                AccountsSoldCount = query.Count(x =>
                    x.LoaiGiaoDich == LoaiGiaoDichConstant.MUA_TAI_KHOAN),
                TransactionCount = _giaoDichTrungGianService.GetQueryable().Count(x => x.TrangThaiGiaoDich == TrangThaiGDTGConstant.HOAN_THANH)
            };

            return DataResponse<SummaryDataDto>.Success(kpi);
        }

        [HttpGet]
        [Route("revenue")]
        public DataResponse<List<MonthlyChartDto>> RevenueChart(DateTime? fromDate, DateTime? toDate)
        {
            // 1. Base query
            var query = _donHangService.GetQueryable()
                .Where(x =>
                    x.TrangThai == TrangThaiDonHangConstant.DA_THANH_TOAN ||
                    x.TrangThai == TrangThaiDonHangConstant.HOAN_THANH
                );

            // 2. Lọc theo khoảng thời gian (nếu có)
            if (fromDate.HasValue && toDate.HasValue)
            {
                var from = fromDate.Value.Date;
                var to = toDate.Value.Date.AddDays(1).AddTicks(-1);

                query = query.Where(x =>
                    x.CreatedDate >= from &&
                    x.CreatedDate <= to
                );
            }

            // 3. Query DB – chỉ lấy những tháng có dữ liệu
            var rawData = query
                .GroupBy(x => new
                {
                    x.CreatedDate.Year,
                    x.CreatedDate.Month
                })
                .Select(g => new MonthlyChartDto
                {
                    Year = g.Key.Year,
                    Month = g.Key.Month,
                    Revenue = g.Sum(x => Math.Abs(x.TongTien)),
                    Profit = g.Sum(x => Math.Abs(x.TongTien)) * 0.4m
                })
                .ToList();

            // 4. Sinh danh sách tất cả các tháng trong khoảng thời gian
            var months = new List<(int Year, int Month)>();

            if (fromDate.HasValue && toDate.HasValue)
            {
                var current = new DateTime(fromDate.Value.Year, fromDate.Value.Month, 1);
                var end = new DateTime(toDate.Value.Year, toDate.Value.Month, 1);

                while (current <= end)
                {
                    months.Add((current.Year, current.Month));
                    current = current.AddMonths(1);
                }
            }
            else
            {
                // fallback nếu không truyền ngày (ví dụ: 12 tháng gần nhất)
                var now = DateTime.Now;
                for (int i = 11; i >= 0; i--)
                {
                    var dt = now.AddMonths(-i);
                    months.Add((dt.Year, dt.Month));
                }
            }

            // 5. Merge dữ liệu – bù các tháng không có giá trị
            var data = months
                .Select(m =>
                {
                    var item = rawData.FirstOrDefault(x =>
                        x.Year == m.Year && x.Month == m.Month
                    );

                    return item ?? new MonthlyChartDto
                    {
                        Year = m.Year,
                        Month = m.Month,
                        Revenue = 0,
                        Profit = 0
                    };
                })
                .OrderBy(x => x.Year)
                .ThenBy(x => x.Month)
                .ToList();

            // 6. Trả kết quả
            return DataResponse<List<MonthlyChartDto>>.Success(data);
        }
    }
}