namespace N.Service.AppUserService.Request
{
    public class AspNetUsersRequest
    {
        public string? UserName { get; set; }
        public string? Name { get; set; }
        public string? Email { get; set; }
        public string? PhoneNumber { get; set; }
        public DateTime? NgaySinh { get; set; }
        public string? DiaChi { get; set; }
        public int Gender { get; set; }
        public string? MatKhau { get; set; }
        public string? Type { get; set; }
    }
}