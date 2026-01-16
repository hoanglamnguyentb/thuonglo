using System.ComponentModel.DataAnnotations.Schema;

namespace N.Model.Entities
{
    [Table("TinTuc")]
    public class TinTuc : AuditableEntity
    {
        public string? Slug { get; set; }
        public string? TieuDe { get; set; }
        public string? NoiDung { get; set; }

        //public string? AnhBia { get; set; }
        public string? TacGia { get; set; }

        public string? TrangThai { get; set; }
        public DateTime ThoiGianXuatBan { get; set; }
        public Guid? GameId { get; set; }
        public string? LoaiTinTuc { get; set; }
    }
}