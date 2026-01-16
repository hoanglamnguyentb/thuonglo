using System.ComponentModel;

namespace N.Service.Constant
{
    public class TrangThaiGDTGConstant
    {
        [DisplayName("Mới tạo")]
        public static string MOI_TAO => "MOI_TAO";

        [DisplayName("Đã nhận tiền")]
        public static string DA_NHAN_TIEN => "DA_NHAN_TIEN";

        [DisplayName("Đang xử lý")]
        public static string DANG_XU_LY => "DANG_XU_LY";

        [DisplayName("Hoàn thành")]
        public static string HOAN_THANH => "HOAN_THANH";

        [DisplayName("Huỷ")]
        public static string HUY => "HUY";

        public static bool IsValid(string value)
        {
            return value == MOI_TAO
                || value == DA_NHAN_TIEN
                || value == DANG_XU_LY
                || value == HOAN_THANH
                || value == HUY;
        }
    }
}