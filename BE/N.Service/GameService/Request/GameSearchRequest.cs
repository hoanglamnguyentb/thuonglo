namespace N.Service.GameService.Request
{
    public class GameSearchRequest
    {
        public int PageIndex { get; set; } = 1;
        public int PageSize { get; set; } = 20;
    }
}