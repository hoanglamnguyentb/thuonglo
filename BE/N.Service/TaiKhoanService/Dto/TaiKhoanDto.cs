using N.Model.Entities;
using System.ComponentModel.DataAnnotations;

namespace N.Service.TaiKhoanService.Dto
{
    public class TaiKhoanDto
    {

        public Guid Id { get; set; }
        public string Code { get; set; } = null!;

        public int GameId { get; set; }
        public string? GameCode { get; set; }

        public string? TrangThai { get; set; }

        public decimal GiaGoc { get; set; }

        public decimal? GiaKhuyenMai { get; set; }

        public string? MoTa { get; set; }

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
        public DateTime? CreatedDate { get; set; }
        public DateTime? UpdatedDate { get; set; }
        public string? CreatedBy { get; set; }
        public string? UpdatedBy { get; set; }

        public List<Media>? Medias { get; set; }
        public string? ThumbnailUrl { get; set; }

        // ===== Thông tin bàn giao (Plain Text - Only for display) =====
        public string? LoginUser { get; set; }
        public string? LoginPassword { get; set; }
        public string? Email { get; set; }
        public string? EmailPassword { get; set; }
        public string? ThongTinKhac { get; set; }
    }
}