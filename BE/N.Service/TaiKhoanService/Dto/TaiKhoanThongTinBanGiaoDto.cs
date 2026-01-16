using N.Model.Entities;

namespace N.Service.TaiKhoanService.Dto
{
    public class TaiKhoanThongTinBanGiaoDto
    {
        public string? LoginUser { get; set; }
        public string? LoginPassword { get; set; }
        public string? Email { get; set; }
        public string? EmailPassword { get; set; }
        public string? ThongTinKhac { get; set; }
        public string? Code { get; set; }
        public DateTime? ThoiDiemBan { get; set; }
        public string? MaDonHang { get; set; }

    }

}