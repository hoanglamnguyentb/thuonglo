'use client';

import TrangThaiGDTGConstant from '@/constants/TrangThaiGDTGConstant';
import { Form, Input, Modal, Select } from 'antd';
import { useEffect } from 'react';

interface Props {
  open: boolean;
  data: any | null;
  onCancel: () => void;
  onSubmit: (values: { trangThaiGiaoDich: string; ghiChu?: string }) => Promise<void>;
}

const UpdateTrangThaiModal: React.FC<Props> = ({ open, data, onCancel, onSubmit }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (data) {
      form.setFieldsValue({
        trangThaiGiaoDich: data.trangThaiGiaoDich,
        ghiChu: data.ghiChu,
      });
    }
  }, [data, form]);

  const handleOk = async () => {
    const values = await form.validateFields();
    await onSubmit(values);
    form.resetFields();
  };

  return (
    <Modal
      title={`Cập nhật trạng thái #${data?.maGiaoDich}`}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      destroyOnClose
    >
      <Form layout="vertical" form={form}>
        <Form.Item
          name="trangThaiGiaoDich"
          label="Trạng thái giao dịch"
          rules={[{ required: true, message: 'Chọn trạng thái' }]}
        >
          <Select options={TrangThaiGDTGConstant.getDropdownList()} />
        </Form.Item>

        <Form.Item name="ghiChu" label="Ghi chú">
          <Input.TextArea rows={4} placeholder="Nhập ghi chú (nếu có)" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UpdateTrangThaiModal;
