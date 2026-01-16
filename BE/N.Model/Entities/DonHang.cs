using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace N.Model.Entities
{
    [Table("DonHang")]
    public class DonHang : AuditableEntity
    {
        public Guid NguoiMuaId { get; set; }
        public decimal TongTien { get; set; }
        public string? TrangThai { get; set; }

        [StringLength(30)]
        public string? MaDonHang { get; set; } // ORD20241215001

        public DateTime? ThoiDiemThanhToan { get; set; }
        public string? LoaiGiaoDich { get; set; }
        public string? PhuongThucThanhToan { get; set; } //
        public string? MaGiaoDich { get; set; }
        public string? GhiChu { get; set; }
        public string? NguoiMuaTen { get; set; }
        public string? NguoiMuaTaiKhoan { get; set; }
        public string? QrUrl { get; set; }
        public DateTime? ExpireAt { get; set; }

        // ===== Agency / ThuongLo Fields =====
        public string? ReferralCode { get; set; } // Mã giới thiệu được áp dụng cho đơn hàng này
        public decimal CommissionAmount { get; set; } = 0; // Hoa hồng ghi nhận cho đại lý
    }
}