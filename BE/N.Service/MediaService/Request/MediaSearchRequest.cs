namespace N.Service.MediaService.Request
{
    public class MediaSearchRequest
    {
        public int PageIndex { get; set; } = 1;
        public int PageSize { get; set; } = 20;
    }
}