using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace N.Model.Entities
{
    [Table("Role")]
    public class Role : AuditableEntity
    {
        [Required]
        public string Name { get; set; }

        [Required]
        public string Code { get; set; }

        public string? Type { get; set; }

        public bool IsActive { get; set; } = false;

        public Guid? DepartmentId { get; set; }
    }
}