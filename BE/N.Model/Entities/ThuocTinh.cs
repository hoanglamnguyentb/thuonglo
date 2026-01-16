using System.ComponentModel.DataAnnotations;

namespace N.Model.Entities
{
    public class ThuocTinh : AuditableEntity
    {
        public int GameId { get; set; }

        [Required, StringLength(100)]
        public string TenThuocTinh { get; set; } = null!;

        // Rank, Server, Skin

        [Required, StringLength(20)]
        public string KieuDuLieu { get; set; } = null!;

        // text, number, dropdown, boolean

        public bool BatBuoc { get; set; } = false;

        public int ThuTuHienThi { get; set; } = 0;

        public Game Game { get; set; } = null!;

        public string? NhomDanhmucCode { get; set; } //Danh mục
        public long? NhomDanhMucId { get; set; } //Danh mục
    }
}