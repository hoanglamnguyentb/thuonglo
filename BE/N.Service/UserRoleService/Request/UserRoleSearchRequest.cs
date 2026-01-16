using N.Service.Dto;

namespace N.Service.UserRoleService.Request
{
    public class UserRoleSearchRequest : SearchBase
    {
        public string? UserId { get; set; }
        public string? RoleId { get; set; }
        public string? CreatedId { get; set; }
        public string? UpdatedId { get; set; }
    }
}