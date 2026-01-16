using N.Model.Entities;

namespace N.Service.TaiKhoanService.Dto
{
    public class TaiKhoanEditDto 
    {
        public Guid Id { get; set; }

        public string? Code { get; set; }
        public string? TrangThai { get; set; }

        public decimal GiaGoc { get; set; }
        public decimal? GiaKhuyenMai { get; set; }
        public string? MoTa { get; set; }

        public string? LoginUser { get; set; }
        public string? LoginPassword { get; set; }
        public string? Email { get; set; }
        public string? EmailPassword { get; set; }

        public bool IsLocked { get; set; }
    }
}