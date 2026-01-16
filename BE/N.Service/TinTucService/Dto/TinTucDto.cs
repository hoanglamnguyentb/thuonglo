using N.Model.Entities;

namespace N.Service.TinTucService.Dto
{
    public class TinTucDto : TinTuc
    {
        public string? ThumbnailUrl { get; set; }
        public List<Media>? Medias { get; set; }
    }
}