'use client';

import authService from '@/services/auth/auth.service';
import { setUserInfo } from '@/store/auth/AuthSlice';
import { AppDispatch } from '@/store/store';
import { Button, Divider, Modal, Typography } from 'antd';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSignalR } from './useSignalR';
import { FacebookFilled } from '@ant-design/icons';
import { facebookFanpage } from '@/configs/facebook.config';

const { Text } = Typography;

interface ISignalRDonHangMessage {
  maDonHang: string;
  soLuongTaiKhoan: number;
}

export const SignalRListener = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [open, setOpen] = useState(false);
  const [donHang, setDonHang] = useState<ISignalRDonHangMessage | null>(null);

  useSignalR('ReceiveMessage', async (data: ISignalRDonHangMessage) => {
    setDonHang(data);
    setOpen(true);

    try {
      const res = await authService.getInfo();
      if (res.data) {
        dispatch(setUserInfo({ data: res.data }));
      }
    } catch (err) {
      console.error('Lấy user info thất bại', err);
    }
  });

  const handleClose = () => {
    setOpen(false);
    setDonHang(null);
    window.location.reload();
  };

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      centered
      width={560}
      title="Giao dịch thành công"
      footer={[
        <Button
          key="goto"
          type="primary"
          onClick={() => {
            handleClose();
            window.location.href = '/thong-tin-ca-nhan?tab=purchased-account';
          }}
        >
          Xem tài khoản đã mua
        </Button>,
        <Button key="fanpage" href={facebookFanpage[0].link} icon={<FacebookFilled />}>
          Liên hệ Fanpage
        </Button>,
      ]}
      destroyOnClose
    >
      {donHang && (
        <div className="space-y-4">
          <Text strong>Giao dịch của bạn đã được thanh toán thành công 🎉</Text>

          <Divider />

          <div>
            <p>
              <Text strong>Mã đơn hàng:</Text>{' '}
              <Text copyable className="font-semibold">
                #{donHang.maDonHang}
              </Text>
            </p>

            <p>
              <Text strong>Số tài khoản đã mua:</Text>{' '}
              <Text>{donHang.soLuongTaiKhoan} tài khoản</Text>
            </p>
          </div>

          <Divider />

          <div>
            <h4>📌 Hướng dẫn tiếp theo</h4>
            <ol className="list-decimal ml-5 space-y-1">
              <li>
                Truy cập trang <b>Tài khoản đã mua</b>
              </li>
              <li>Nhận thông tin đăng nhập cho từng tài khoản</li>
              <li>Liên hệ Fanpage để được hỗ trợ đổi bảo mật</li>
            </ol>
          </div>

          <Divider />

          <Text type="secondary">
            ⏱ Thời gian hỗ trợ: <b>08:00 – 23:00</b> hằng ngày (trong vòng <b>24h</b> kể từ khi
            thanh toán)
          </Text>
        </div>
      )}
    </Modal>
  );
};
