using N.Service.Dto;

namespace N.Service.RoleService.Request
{
    public class RoleSearchRequest : SearchBase
    {
        public string? CreatedId { get; set; }
        public string? UpdatedId { get; set; }
        public string? Name { get; set; }
        public string? Code { get; set; }
        public Guid? DepartmentId { get; set; }
    }
}