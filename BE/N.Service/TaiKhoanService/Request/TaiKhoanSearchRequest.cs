namespace N.Service.TaiKhoanService.Request
{
    public class TaiKhoanSearchRequest
    {
        public int PageIndex { get; set; } = 1;
        public int PageSize { get; set; } = 20;
        public string? SearchText { get; set; }
        public string? GameCode { get; set; }
        public string? Code { get; set; }
        public string? TrangThai { get; set; }
        public int? GiaTu { get; set; }
        public int? GiaDen { get; set; }
        public Guid? NguoiMuaId { get; set; }
        public List<string>? TrangThaiList { get; set; }
        public bool RevealSensitive { get; set; } = false;
    }
}