'use client';

import React, { useEffect } from 'react';
import { Form, Input, InputNumber, Modal, Radio } from 'antd';
import { IModuleDto } from '@/services/module/module.service';

interface UpsertModalProps {
  open: boolean;
  data: IModuleDto | null;
  onCancel: () => void;
  onSubmit: (values: any) => Promise<void>;
}

const UpsertModal: React.FC<UpsertModalProps> = ({ open, data, onCancel, onSubmit }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (!data) {
      form.resetFields();
      form.setFieldsValue({
        order: 0,
        isShow: true,
      });
      return;
    }

    form.setFieldsValue({
      ...data,
    });
  }, [data, form]);

  const handleOk = async () => {
    const values = await form.validateFields();

    await onSubmit({
      ...values,
      id: data?.id,
    });

    form.resetFields();
  };

  return (
    <Modal
      title={data ? 'Chỉnh sửa chức năng' : 'Thêm mới chức năng'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      okText="Lưu"
      cancelText="Hủy"
      width={600}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="Mã chức năng"
          name="code"
          rules={[{ required: true, message: 'Vui lòng nhập mã chức năng' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Tên chức năng"
          name="name"
          rules={[{ required: true, message: 'Vui lòng nhập tên chức năng' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Thứ tự"
          name="order"
          rules={[
            {
              type: 'number',
              min: 0,
              message: 'Giá trị phải ≥ 0',
            },
          ]}
        >
          <InputNumber style={{ width: '100%' }} min={0} />
        </Form.Item>

        <Form.Item label="Trạng thái" name="isShow" initialValue={true}>
          <Radio.Group>
            <Radio value={true}>Hiển thị</Radio>
            <Radio value={false}>Không hiển thị</Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item label="Class CSS" name="classCss">
          <Input />
        </Form.Item>

        <Form.Item label="Style CSS" name="styleCss">
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UpsertModal;
