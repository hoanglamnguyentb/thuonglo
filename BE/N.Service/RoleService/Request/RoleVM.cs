namespace N.Service.RoleService.Request
{
    public class RoleVM
    {
        public Guid Id { get; set; }
        public string Name { get; set; }

        public string Code { get; set; }

        public bool IsChecked { get; set; } = false;
    }
}