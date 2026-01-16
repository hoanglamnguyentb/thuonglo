using N.Service.Dto;

namespace N.Service.NotificationService.Request
{
    public class NotificationSearch : SearchBase
    {
        public string? ItemId { get; set; }
        public string? CreatedId { get; set; }
        public string? UpdatedId { get; set; }
        public Guid? FromUser { get; set; }
        public string? FromUserName { get; set; }//
        public Guid? ToUser { get; set; }
        public string? Message { get; set; }
        public string? Link { get; set; }
        public string? Type { get; set; }
        public DateTime? FromDate { get; set; }
        public DateTime? ToDate { get; set; }
        public bool? IsRead { get; set; }
    }
}