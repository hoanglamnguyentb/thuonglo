using System.ComponentModel.DataAnnotations;

namespace N.Model.Entities
{
    public class GiaTriThuocTinh : AuditableEntity
    {
        public int TaiKhoanId { get; set; }
        public int? ThuocTinhId { get; set; }
        public string? ThuocTinhTxt { get; set; }

        [Required]
        public string? GiaTri { get; set; }

        public string? GiaTriTxt { get; set; }
        public string? KieuDuLieu { get; set; }
    }
}