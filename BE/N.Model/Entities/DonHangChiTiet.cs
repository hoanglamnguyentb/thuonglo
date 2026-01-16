using System.ComponentModel.DataAnnotations.Schema;

namespace N.Model.Entities
{
    [Table("DonHangChiTiet")]
    public class DonHangChiTiet : AuditableEntity
    {
        public Guid DonHangId { get; set; }
        public Guid TaiKhoanId { get; set; }
        public decimal Gia { get; set; }
        public string? TaiKhoanCode { get; set; }
    }
}