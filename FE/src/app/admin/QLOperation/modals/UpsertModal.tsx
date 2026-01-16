'use client';

import { Form, Input, InputNumber, Modal, Radio, Select } from 'antd';
import React, { useEffect } from 'react';
import { toast } from 'react-toastify';
import { DropdownOption } from '@/types/general';
import operationService, {
  IOperationDto,
  IUpsertOperationRequest,
} from '@/services/operation/operation.service';

interface UpsertModalProps {
  open: boolean;
  data: IOperationDto | null;
  moduleId: string;
  dropModules: DropdownOption[];
  onCancel: () => void;
  onSuccess: () => void;
}

const UpsertModal: React.FC<UpsertModalProps> = ({
  open,
  data,
  moduleId,
  dropModules,
  onCancel,
  onSuccess,
}) => {
  const [form] = Form.useForm<IUpsertOperationRequest>();

  useEffect(() => {
    if (!data) {
      form.resetFields();
      form.setFieldsValue({
        moduleId,
        isShow: true,
        order: 0,
      });
      return;
    }

    form.setFieldsValue(data);
  }, [data, moduleId, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();

      if (data) {
        const res = await operationService.update(values);
        if (!res.status) throw new Error(res.message);
        toast.success('Cập nhật thao tác thành công');
      } else {
        const res = await operationService.create(values);
        if (!res.status) throw new Error(res.message);
        toast.success('Tạo thao tác thành công');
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
      title={data ? 'Chỉnh sửa thao tác' : 'Thêm mới thao tác'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      okText="Xác nhận"
      cancelText="Đóng"
      width={600}
      style={{ top: 20 }}
      destroyOnClose
    >
      <Form layout="vertical" form={form}>
        {data && (
          <Form.Item name="id" hidden>
            <Input />
          </Form.Item>
        )}

        <Form.Item name="moduleId" label="Tên chức năng" rules={[{ required: true }]}>
          <Select
            options={dropModules.map((m) => ({
              label: m.label,
              value: m.value.toLowerCase(),
            }))}
          />
        </Form.Item>

        <Form.Item name="code" label="Mã thao tác" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="name" label="Tên thao tác" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="url" label="Đường dẫn" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="order" label="Thứ tự">
          <InputNumber min={0} style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item name="isShow" label="Trạng thái">
          <Radio.Group>
            <Radio value={true}>Hiển thị</Radio>
            <Radio value={false}>Không hiển thị</Radio>
          </Radio.Group>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UpsertModal;
