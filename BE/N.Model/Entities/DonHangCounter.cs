using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace N.Model.Entities
{
    [Table("DonHangCounter")]
    public class DonHangCounter : AuditableEntity
    {
        [StringLength(8)]
        public string Ngay { get; set; } = null!;

        public int SoThuTu { get; set; }
    }
}