import { useSelector } from '@/store/hooks';
import { formatCurrencyVND } from '@/utils/format';
import { Divider } from 'antd';

const HoSo = () => {
  const user = useSelector((state) => state.auth.User);
  const userIdShort = user?.id?.split('-').pop();

  return (
    <>
      <div className="text-2xl uppercase">Thông tin cá nhân</div>
      <Divider className="bg-white"></Divider>
      <div className="space-y-3">
        <div className="flex justify-between">
          <span>ID của bạn</span>
          <span className="font-semibold text-lg">#{userIdShort}</span>
        </div>

        <div className="flex justify-between">
          <span>Tên tài khoản</span>
          <span className="font-semibold">{user?.fullName ?? user?.userName}</span>
        </div>

        <div className="flex justify-between">
          <span>Email</span>
          <span className="font-semibold">{user?.email}</span>
        </div>

        <div className="flex justify-between">
          <span>Số điện thoại</span>
          <span className="font-semibold">{user?.phoneNumber}</span>
        </div>

        <div className="flex justify-between" hidden>
          <span>Đã giao dịch</span>
          {user?.soDu && (
            <span className="font-semibold text-green-400 text-lg">
              {formatCurrencyVND(user?.soDu)}
            </span>
          )}
        </div>
      </div>
    </>
  );
};

export default HoSo;
