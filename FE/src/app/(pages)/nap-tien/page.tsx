'use client';
import donHangService, { IDonHangDto } from '@/services/donHang/donHang.service';
import { QrcodeOutlined } from '@ant-design/icons';
import { Button, Form, InputNumber } from 'antd';
import { useState } from 'react';
import Container from '../components/container/Container';
import ContainerFluid from '../components/container/ContainerFluid';
import PaymentModal from '../components/modals/PaymentModal';
import H2 from '../components/typography/H2';

const NapTienPage = () => {
  const [form] = Form.useForm();
  const [openModal, setOpenModal] = useState(false);
  const [donHang, setDonHang] = useState<IDonHangDto | null>(null);

  const handleCreateQR = async () => {
    const values = await form.validateFields();
    const res = await donHangService.taoGiaoDichNapTien({
      phuongThucThanhToan: 'NAP_TIEN',
      soTien: values.soTien,
    });
    if (res.status) {
      setDonHang(res.data);
    }
    setOpenModal(true);
  };

  const handleClosePaymentModal = () => {
    setOpenModal(false);
    setDonHang(null);
  };

  return (
    <ContainerFluid img="/img/BG7.png">
      <Container className="py-12 text-center flex flex-col items-center gap-4">
        <H2 className="mb-2">TẠO MÃ QR</H2>
        <p className="text-white/80 mb-6 text-sm">
          Hệ thống sẽ tạo mã QR tương ứng với số tiền bạn nhập
        </p>
        {/* Form */}
        <Form form={form} layout="vertical" className="flex flex-col items-center">
          <Form.Item
            name="soTien"
            rules={[
              { required: true, message: 'Vui lòng nhập số tiền' },
              {
                type: 'number',
                min: 1000,
                message: 'Số tiền phải lớn hơn 1.000đ',
              },
            ]}
          >
            <InputNumber<number>
              placeholder="50.000"
              min={0}
              className="w-[200px]!"
              formatter={(v) => (v ? `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : '')}
              // parser={(v) => Number(v?.replace(/\./g, '') || 0)}
              controls={false}
            />
          </Form.Item>

          <Button
            type="primary"
            className="w-[200px]"
            icon={<QrcodeOutlined />}
            onClick={handleCreateQR}
          >
            Tạo mã QR
          </Button>
        </Form>
      </Container>
      <PaymentModal open={openModal} onClose={handleClosePaymentModal} data={donHang} />
    </ContainerFluid>
  );
};

export default NapTienPage;
