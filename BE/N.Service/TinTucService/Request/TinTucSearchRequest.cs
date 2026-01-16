namespace N.Service.TinTucService.Request
{
    public class TinTucSearchRequest
    {
        public int PageIndex { get; set; } = 1;
        public int PageSize { get; set; } = 20;
        public string? SearchText { get; set; }
        public string? TrangThai { get; set; }
        public Guid? GameId { get; set; }
        public string? LoaiTinTuc { get; set; }
    }
}