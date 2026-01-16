using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace N.Model.Entities
{
    [Table("GiaoDichTrungGian")]
    public class GiaoDichTrungGian : AuditableEntity
    {
        // ===== MÃ GIAO DỊCH =====
        [Required]
        [MaxLength(50)]
        public string MaGiaoDich { get; set; } = null!;

        public string? TenBenMua { get; set; }
        public string? UidBenMua { get; set; }
        public string? FacebookBenMua { get; set; }
        public string? AvatarBenMua { get; set; }
        public string? AssociatedPageIdBenMua { get; set; }

        public string? TenBenBan { get; set; }
        public string? UidBenBan { get; set; }
        public string? FacebookBenBan { get; set; }
        public string? AvatarBenBan { get; set; }
        public string? AssociatedPageIdBenBan { get; set; }

        public string? TenNganHang { get; set; }
        public string? SoTaiKhoan { get; set; }
        public string? ChuTaiKhoan { get; set; }

        public int? SoTien { get; set; }
        public int? PhiTrungGian { get; set; }
        public int? TongTien { get; set; }

        public string? NoiDungChuyenKhoan { get; set; }

        public string? GhiChu { get; set; }
        public string? TrangThaiGiaoDich { get; set; }

        public DateTime? ThoiDiemThanhToan { get; set; }
        public string? MaGiaoDichSePay { get; set; }
        public string? QrUrl { get; set; }
        public string? MidmanUid { get; set; }

    }
}