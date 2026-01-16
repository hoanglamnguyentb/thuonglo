using N.Service.MediaService.Request;
using System.ComponentModel.DataAnnotations;

namespace N.Service.GameService.Request
{
    public class UpsertGameRequest
    {
        [Required, StringLength(100)]
        public string Ten { get; set; } = null!;

        [Required, StringLength(50)]
        public string Code { get; set; } = null!;

        [StringLength(500)]
        public string? MoTa { get; set; }

        public int ThuTuHienThi { get; set; } = 0;
        public bool ChoPhepBan { get; set; } = true;
        public bool IsHot { get; set; } = false;
        public int TongSoTaiKhoan { get; set; } = 0;
        public int SoTaiKhoanDaBan { get; set; } = 0;
        public List<UpsertMediaRequest>? Medias { get; set; }
    }
}