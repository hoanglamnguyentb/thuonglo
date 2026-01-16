namespace N.Service.DonHangService.Request
{
    public class UpsertDonHangRequest
    {
        public List<Guid> TaiKhoanIds { get; set; } = [];
        public string PhuongThucThanhToan { get; set; } = null!;
        public decimal SoTien { get; set; }
        public string? ReferralCode { get; set; }
    }
}