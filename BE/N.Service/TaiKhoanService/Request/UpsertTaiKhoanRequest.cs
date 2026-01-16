using N.Service.MediaService.Request;
using System.ComponentModel.DataAnnotations;

namespace N.Service.TaiKhoanService.Request
{
    public class UpsertTaiKhoanRequest
    {
        // ===== Thông tin hiển thị =====
        [StringLength(100)]
        public string? Code { get; set; }

        public int GameId { get; set; }
        public string? GameCode { get; set; }

        public string? TrangThai { get; set; } // dùng TrangThaiTaiKhoanConstant

        public decimal GiaGoc { get; set; }

        public decimal? GiaKhuyenMai { get; set; }

        [StringLength(1000)]
        public string? MoTa { get; set; }

        // ===== Thông tin bàn giao (ENCRYPT) =====
        public string? LoginUser { get; set; }

        public string? LoginPassword { get; set; }

        public string? Email { get; set; }

        public string? EmailPassword { get; set; }
        public string? ThongTinKhac { get; set; }

        // ===== Quản lý =====
        public Guid? NguoiMuaId { get; set; }

        public DateTime? ThoiDiemBan { get; set; }

        public bool DaTraThongTin { get; set; } = false;

        public DateTime? ThoiDiemGiuCho { get; set; }

        public Guid? DonHangGiuChoId { get; set; }

        //Thông tin chung
        public string? ThongTinChiTiet { get; set; }

        public string? LoaiTaiKhoan { get; set; }
        public int SkinDao { get; set; }
        public int SkinSung { get; set; }

        //Valorant
        public string? PlatForm { get; set; }

        public string? KhuVuc { get; set; }
        public string? Rank { get; set; }
        public int Level { get; set; }
        public int Vp { get; set; }
        public int BattlePass { get; set; }

        //DeltaForce
        public int LevelChienDich { get; set; }

        public int LevelChienTruong { get; set; }

        // ===== Media =====
        public List<UpsertMediaRequest>? Medias { get; set; }
    }
}