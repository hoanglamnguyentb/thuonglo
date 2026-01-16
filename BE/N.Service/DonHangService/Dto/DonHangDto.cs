using N.Model.Entities;
using System.Web;

namespace N.Service.DonHangService.Dto
{
    public class DonHangDto : DonHang
    {
        //public string? QrUrl
        //{
        //    get
        //    {
        //        return
        //$"https://img.vietqr.io/image/ACB-16900001-compact2.png" +
        //$"?amount={Math.Abs(TongTien)}" +
        //$"&addInfo={HttpUtility.UrlEncode(MaDonHang)}";
        //    }
        //}

        public string? QrUrl { get; set; }

        public List<DonHangChiTiet>? ChiTiets { get; set; }
    }
}