using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace N.Model.Entities
{
    [Table("LogGiaoDich")]
    public class LogGiaoDich : AuditableEntity
    {
        [MaxLength(100)]
        public string MaGiaoDichSePay { get; set; } = null!;

        public string? MaGiaoDich { get; set; }

        // Callback data
        public decimal? SoTien { get; set; }

        public DateTime? ThoiDiemThanhToan { get; set; }

        // Raw callback
        public string? RawCallbackJson { get; set; }

        // Xử lý callback
        public bool DaXuLy { get; set; }

        public string? KetQuaXuLy { get; set; } // SUCCESS / FAIL
        public string? LoiXuLy { get; set; }
        public string? NoiDung { get; set; }

        // Phân loại
        public string? LoaiGiaoDich { get; set; } // DonHang / TrungGian

        public string? HanhDong { get; set; }     // CALLBACK / RETRY
    }
}