'use client';

import { Form, Input, Modal } from 'antd';
import React, { useEffect } from 'react';
import { toast } from 'react-toastify';
import roleService, { IRoleDto, IUpsertRoleRequest } from '@/services/role/role.service';

interface UpsertModalProps {
  open: boolean;
  data: IRoleDto | null;
  onCancel: () => void;
  onSuccess: () => void;
}

const UpsertModal: React.FC<UpsertModalProps> = ({ open, data, onCancel, onSuccess }) => {
  const [form] = Form.useForm<IUpsertRoleRequest>();

  useEffect(() => {
    if (!data) {
      form.resetFields();
      return;
    }

    form.setFieldsValue(data);
  }, [data, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();

      if (data) {
        const res = await roleService.update(values);
        if (!res.status) throw new Error(res.message);
        toast.success('Chỉnh sửa nhóm quyền thành công');
      } else {
        const res = await roleService.create(values);
        if (!res.status) throw new Error(res.message);
        toast.success('Tạo nhóm quyền thành công');
      }

      form.resetFields();
      onSuccess();
      onCancel();
    } catch (err: any) {
      toast.error(err.message || 'Có lỗi xảy ra');
    }
  };

  return (
    <Modal
      title={data ? 'Chỉnh sửa nhóm quyền' : 'Thêm mới nhóm quyền'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      okText="Xác nhận"
      cancelText="Đóng"
      width={600}
      destroyOnClose
    >
      <Form layout="vertical" form={form}>
        {data && (
          <Form.Item name="id" hidden>
            <Input />
          </Form.Item>
        )}

        <Form.Item
          name="code"
          label="Mã nhóm quyền"
          rules={[{ required: true, message: 'Vui lòng nhập mã nhóm quyền' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="name"
          label="Tên nhóm quyền"
          rules={[{ required: true, message: 'Vui lòng nhập tên nhóm quyền' }]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UpsertModal;
