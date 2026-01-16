namespace N.Service.DonHangService.Request
{
    public class DonHangSearchRequest
    {
        public int PageIndex { get; set; } = 1;
        public int PageSize { get; set; } = 20;
        public string? LoaiGiaoDich { get; set; }
        public string? MaDonHang { get; set; }
        public string? MaGiaoDich { get; set; }
        public string? TrangThai { get; set; }
        public string? SearchText { get; set; }
        public Guid? NguoiMuaId { get; set; }
    }
}