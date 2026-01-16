using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace N.Model.Entities
{
    [Table("RoleOperation")]
    public class RoleOperation : AuditableEntity
    {
        [Required]
        public Guid RoleId { get; set; }

        [Required]
        public Guid OperationId { get; set; }

        [Required]
        public int IsAccess { get; set; }
    }
}