using N.Model.Entities;

namespace N.Service.RoleService.Dto
{
    public class RoleDto : Role
    {
        public bool IsGanNguoi { get; set; }
        public string Type_txt { get; set; }
    }
}