using System.ComponentModel.DataAnnotations.Schema;

namespace N.Model.Entities
{
    [Table("ThanhToan")]
    public class ThanhToan : AuditableEntity
    {
        public Guid DonHangId { get; set; }

        public decimal SoTien { get; set; }

        public string PhuongThuc { get; set; } = "SePay";

        public string? TrangThai { get; set; }
        // Pending, Success, Failed

        public string? MaGiaoDich { get; set; }

        public string? RawCallback { get; set; }

        public DonHang DonHang { get; set; } = null!;
    }
}