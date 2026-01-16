namespace N.Service.GiaoDichTrungGianService.Request
{
    public class UpsertGiaoDichTrungGianRequest
    {
        // ===== MÃ GIAO DỊCH =====
        public string? TenBenMua { get; set; }
        public string? UidBenMua { get; set; }
        public string? FacebookBenMua { get; set; }
        //public string? AvatarBenMua { get; set; }

        public string? TenBenBan { get; set; }
        public string? UidBenBan { get; set; }
        public string? FacebookBenBan { get; set; }
        //public string? AvatarBenBan { get; set; }

        //public string? TenNganHang { get; set; }
        //public string? SoTaiKhoan { get; set; }
        //public string? ChuTaiKhoan { get; set; }

        public int? SoTien { get; set; }
        public int? PhiTrungGian { get; set; }
        public int? TongTien { get; set; }

        public string? GhiChu { get; set; }
        public string? TrangThaiGiaoDich { get; set; }
        public string? MidmanUid { get; set; }
    }
}