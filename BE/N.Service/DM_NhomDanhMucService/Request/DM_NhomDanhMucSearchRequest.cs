using N.Service.Dto;

namespace N.Service.DM_NhomDanhMucService.Request
{
    public class DM_NhomDanhMucSearchRequest : SearchBase
    {
        public string? CreatedId { get; set; }
        public string? UpdatedId { get; set; }
        public string? GroupName { get; set; }
        public string? GroupCode { get; set; }
    }
}