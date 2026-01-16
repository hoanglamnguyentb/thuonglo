using N.Service.DonHangService.Dto;

namespace N.Service.DashboardService.Dto
{
    public class DashboardDto
    {
        public SummaryDataDto? SummaryData { get; set; }
        public List<MonthlyChartDto>? MonthlyChart { get; set; }
        public List<TopItemDto>? TopGames { get; set; }
        public List<TopItemDto>? TopItems { get; set; }
        public List<DonHangDto>? Orders { get; set; }
        public List<DonHangDto>? PendingOrders { get; set; }
    }

    public class SummaryDataDto
    {
        public decimal RevenueToday { get; set; }
        public int OrderCount { get; set; }
        public int AccountsSoldCount { get; set; }
        public int TransactionCount { get; set; }
    }

    public class MonthlyChartDto
    {
        public int Year { get; set; }
        public int Month { get; set; }
        public decimal Revenue { get; set; }
        public decimal Profit { get; set; }

        public DateTime Date
        {
            get
            {
                return new DateTime(Year, Month, 1);
            }
        }
    }

    public class TopItemDto
    {
        public string? Label { get; set; }
        public int Value { get; set; }
    }

    public class OrderTableDto
    {
        public string? Id { get; set; }
        public string? Customer { get; set; }
        public string? Product { get; set; }
        public decimal Total { get; set; }
        public string? Status { get; set; }
        public DateTime Date { get; set; }
    }

    public class TopChartsViewModel
    {
        public List<TopItemDto>? TopDMGames { get; set; }
        public List<TopItemDto>? TopVatpPhams { get; set; }
        public int Days { get; set; }
    }
}