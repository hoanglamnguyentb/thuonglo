using System.ComponentModel;

namespace N.Service.Constant
{
    public class TrangThaiDonHangConstant
    {
        [DisplayName("Chờ thanh toán")]
        public static string CHO_THANH_TOAN => "CHO_THANH_TOAN";

        [DisplayName("Đã thanh toán")]
        public static string DA_THANH_TOAN => "DA_THANH_TOAN";

        [DisplayName("Đang xử lý")]
        public static string DANG_XU_LY => "DANG_XU_LY";

        [DisplayName("Hoàn thành")]
        public static string HOAN_THANH => "HOAN_THANH";

        [DisplayName("Đã huỷ")]
        public static string DA_HUY => "DA_HUY";

        [DisplayName("Hết hạn")]
        public static string HET_HAN => "HET_HAN";

        [DisplayName("Thất bại")]
        public static string THAT_BAI => "THAT_BAI";
    }
}