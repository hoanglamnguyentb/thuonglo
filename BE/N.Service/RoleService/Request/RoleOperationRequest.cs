namespace N.Service.RoleService.Request
{
    public class RoleOperationMultiRequest
    {
        public Guid Id { get; set; }
        public List<Guid> ListOperation { get; set; }
    }
}