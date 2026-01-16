using System.Web;

namespace N.Api.Hellper
{
    public class VietQrHelper
    {
        public static string BuildQrUrl(
        IConfiguration configuration,
        decimal tongTien,
        string maDonHang)
        {
            var bankCode = configuration["BankAccountSetting:BankCode"];
            var accountNo = configuration["BankAccountSetting:AccountNo"];

            return
                $"https://img.vietqr.io/image/{bankCode}-{accountNo}-compact.png" +
                $"?amount={Math.Abs(tongTien)}" +
                $"&addInfo={HttpUtility.UrlEncode(maDonHang)}";
        }
    }
}
