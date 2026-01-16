using System.ComponentModel.DataAnnotations;

namespace N.Model.Entities
{
    public class Game : AuditableEntity
    {
        // ===== Thông tin cơ bản =====
        [Required, StringLength(100)]
        public string Ten { get; set; } = null!;        // Valorant

        [Required, StringLength(50)]
        public string Code { get; set; } = null!;       // valorant

        [StringLength(500)]
        public string? MoTa { get; set; }

        public int ThuTuHienThi { get; set; } = 0;

        // ===== Bán hàng =====
        public bool ChoPhepBan { get; set; } = true;

        public bool IsHot { get; set; } = false;

        // ===== Thống kê (cache) =====
        public int TongSoTaiKhoan { get; set; } = 0;

        public int SoTaiKhoanDaBan { get; set; } = 0;
    }
}