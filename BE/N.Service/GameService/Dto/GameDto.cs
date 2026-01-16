using N.Model.Entities;

namespace N.Service.GameService.Dto
{
    public class GameDto : Game
    {
        public List<Media>? Medias { get; set; }
    }
}