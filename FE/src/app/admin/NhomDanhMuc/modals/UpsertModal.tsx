'use client';

import React, { useEffect } from 'react';
import { Form, Input, Modal } from 'antd';
import { IDM_NhomDanhMuccDto } from '@/services/nhomDanhMuc/nhomDanhMuc.service';

interface UpsertModalProps {
  open: boolean;
  data: IDM_NhomDanhMuccDto | null;
  onCancel: () => void;
  onSubmit: (values: any) => Promise<void>;
}

const UpsertModal: React.FC<UpsertModalProps> = ({ open, data, onCancel, onSubmit }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (!data) {
      form.resetFields();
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
      title={data ? 'Chỉnh sửa nhóm danh mục' : 'Thêm mới nhóm danh mục'}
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
          label="Mã nhóm danh mục"
          name="groupCode"
          rules={[{ required: true, message: 'Vui lòng nhập mã nhóm danh mục' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Tên nhóm danh mục"
          name="groupName"
          rules={[{ required: true, message: 'Vui lòng nhập tên nhóm danh mục' }]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UpsertModal;
