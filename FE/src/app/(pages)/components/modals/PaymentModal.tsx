/* eslint-disable @next/next/no-img-element */
import { facebookFanpage } from '@/configs/facebook.config';
import { paymentInfo } from '@/configs/payment.config';
import donHangService, { IDonHangDto } from '@/services/donHang/donHang.service';
import { Modal as AntModal, Button, Modal, Space, Table, Typography, message } from 'antd';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
const { Text, Title } = Typography;

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  data?: IDonHangDto | null;
}

export default function PaymentModal({ open, onClose, data }: PaymentModalProps) {
  const [loading, setLoading] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(120);

  const calcSecondsLeft = (expireAt?: string) => {
    if (!expireAt) return 0;

    const expireTime = new Date(expireAt).getTime();
    const now = Date.now();

    return Math.max(Math.floor((expireTime - now) / 1000), 0);
  };

  const huyThanhToanAPI = useCallback(async () => {
    if (!data) return;

    try {
      setLoading(true);
      const res = await donHangService.huyThanhToan(data.id);
      if (res.status) {
        // message.success('Huỷ thanh toán thành công');
        onClose();
      } else {
        message.error('Huỷ thanh toán thất bại');
      }
    } catch {
      message.error('Huỷ thanh toán thất bại');
    } finally {
      setLoading(false);
    }
  }, [data, onClose]);

  const handleHuyThanhToan = useCallback(
    async (showConfirm = true) => {
      if (!data) return;

      if (showConfirm) {
        AntModal.confirm({
          title: 'Xác nhận huỷ thanh toán',
          content: 'Bạn có chắc chắn muốn huỷ giao dịch này không?',
          okText: 'Huỷ thanh toán',
          cancelText: 'Không',
          okButtonProps: { danger: true },
          onOk: async () => {
            await huyThanhToanAPI();
          },
        });
      } else {
        await huyThanhToanAPI();
      }
    },
    [data, huyThanhToanAPI]
  );

  const handleFakeThanhToanThanhCong = async () => {
    try {
      setLoading(true);
      const res = await donHangService.fakeThanhToanThanhCong(data!.id);
      if (res.status) {
        message.success('Fake thanh toán thành công');
        onClose();
      }
    } catch {
      message.error('Fake thanh toán thất bại');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!open || !data?.expireAt) return;

    setSecondsLeft(calcSecondsLeft(data.expireAt));

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleHuyThanhToan(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [open, data?.expireAt, handleHuyThanhToan]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (!open) {
      setSecondsLeft(0);
      setLoading(false);
    }
  }, [open]);

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={
        <Space>
          {/* <Button
            onClick={handleFakeThanhToanThanhCong}
            loading={loading}
            variant="outlined"
            color="primary"
          >
            FakeThanhToanThanhCong {data?.loaiGiaoDich === 'NAP_TIEN' ? 'nạp tiền' : 'thanh toán'}
          </Button> */}
          <Button
            onClick={() => handleHuyThanhToan(true)}
            loading={loading}
            variant="outlined"
            color="primary"
            disabled={secondsLeft === 0}
          >
            Huỷ {data?.loaiGiaoDich === 'NAP_TIEN' ? 'nạp tiền' : 'thanh toán'}
          </Button>
          <Button onClick={onClose}>Đóng</Button>
        </Space>
      }
      style={{ top: 20 }}
      width={680}
      title={
        <Title level={4} style={{ textAlign: 'center' }}>
          {data?.loaiGiaoDich === 'NAP_TIEN' ? 'Nạp tiền vào ví' : 'Thanh toán đơn hàng'}
        </Title>
      }
    >
      <div style={{ textAlign: 'center' }}>
        <Text>
          Quét mã QR bên dưới để{' '}
          {data?.loaiGiaoDich === 'NAP_TIEN' ? 'nạp tiền vào ví' : 'thanh toán đơn hàng'}
        </Text>

        <div className="relative flex justify-center items-center my-4">
          <img src={data?.qrUrl} alt="QR Payment" width={260} className="shadow-lg" />

          <div
            className="absolute top-1/2 left-1/2 
              -translate-x-1/2 -translate-y-1/2
              p-0.5 rounded-full
              bg-linear-to-r from-red-700 via-red-600 to-red-500"
          >
            <img
              src={facebookFanpage[0].avatar}
              alt="Fanpage Avatar"
              className="w-8 h-8 rounded-full bg-white"
            />
          </div>
        </div>

        <div className="text-center mt-2 mb-3">
          <Text type={secondsLeft === 0 ? 'danger' : 'warning'} className="text-lg!">
            ⏱ Thời gian thanh toán còn lại: <b>{formatTime(secondsLeft)}</b>
          </Text>
        </div>

        <Table
          pagination={false}
          size="small"
          bordered
          columns={[
            {
              title: 'Thụ hưởng',
              dataIndex: 'label',
              key: 'label',
              width: '40%',
            },
            {
              title: paymentInfo.accountName,
              dataIndex: 'value',
              key: 'value',
            },
          ]}
          dataSource={[
            {
              key: '2',
              label: 'Số tài khoản',
              value: paymentInfo.accountNumber,
            },
            {
              key: '3',
              label: 'Số tiền',
              value: `${Math.abs(data?.tongTien ?? 0)?.toLocaleString()} đ`,
            },
            {
              key: '4',
              label: 'Nội dung chuyển khoản',
              value: (
                <Text strong copyable>
                  {data?.maDonHang}
                </Text>
              ),
            },
          ]}
        />
        <div className="mt-4 text-sm">
          <div className="text-center mb-3">
            ⏳ <b>Nếu sau 5 phút</b> bạn chưa được cộng tiền hoặc đơn mua tài khoản chưa được xử lý
            thành công, vui lòng <b>liên hệ ngay</b> với bộ phận hỗ trợ để được kiểm tra và xử lý
            kịp thời.
          </div>

          <div className="text-center mb-3">
            Fanpage:{' '}
            <Link
              href={facebookFanpage[0].link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold"
            >
              Chăm Sóc Khách Hàng
            </Link>
            <br />
            Hotline:{' '}
            <a className="text-blue-600 font-semibold" href="tel:0325211001">
              0325.211.001
            </a>
          </div>

          <div className="border-t my-3"></div>

          <div className="text-center text-red-500 font-semibold">
            ⚠️ Chú ý: Vui lòng nhập <b>đúng nội dung chuyển khoản</b> theo hướng dẫn. Nếu nội dung
            bị sai hoặc thiếu dẫn đến hệ thống không nhận diện được, đơn hàng có thể bị chuyển sang
            ID khác và shop sẽ
            <b> không chịu trách nhiệm</b> trong trường hợp này.
          </div>
        </div>
      </div>
    </Modal>
  );
}
