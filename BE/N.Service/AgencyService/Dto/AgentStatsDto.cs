namespace N.Service.AgencyService.Dto
{
    public class AgentStatsDto
    {
        public decimal TotalSales { get; set; }
        public decimal TotalCommission { get; set; }
        public int TotalOrders { get; set; }
        public string ReferralCode { get; set; }
        public List<CommissionHistoryDto> History { get; set; } = new List<CommissionHistoryDto>();
    }

    public class CommissionHistoryDto
    {
        public DateTime Date { get; set; }
        public string OrderCode { get; set; }
        public decimal Amount { get; set; }
        public string Status { get; set; }
    }
}
