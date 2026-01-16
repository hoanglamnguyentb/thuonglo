namespace N.Service.NotificationService.Request
{
    public class NotificationNhacNhoRequest
    {
        public string? Message { get; set; }
        public string? Link { get; set; }
        public Guid? FromUser { get; set; }
        public string FromUserName { get; set; }
        public Guid? ItemId { get; set; }
    }
}