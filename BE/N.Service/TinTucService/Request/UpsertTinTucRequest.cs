using N.Service.MediaService.Request;

namespace N.Service.TinTucService.Request
{
    public class UpsertTinTucRequest
    {
        public string? Slug { get; set; }
        public string? TieuDe { get; set; }
        public string? NoiDung { get; set; }
        public string? TacGia { get; set; }
        public string? TrangThai { get; set; }
        public string? LoaiTinTuc { get; set; }
        public DateTime ThoiGianXuatBan { get; set; }
        public Guid? GameId { get; set; }
        public List<UpsertMediaRequest>? Medias { get; set; }
    }
}