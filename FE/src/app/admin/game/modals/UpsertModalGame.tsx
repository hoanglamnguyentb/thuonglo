'use client';

import React, { useEffect } from 'react';
import {
  Modal,
  Form,
  Input,
  InputNumber,
  Switch,
  Space,
  UploadFile,
  UploadProps,
  message,
  Upload,
  Image,
} from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { uploadFileService } from '@/services/upload.service';
import ImageUpload from '@/components/common/ImageUpload';
import { IGameDto } from '@/services/game/game.service';

interface UpsertModalProps {
  open: boolean;
  data: IGameDto | null;
  onCancel: () => void;
  onSubmit: (values: any) => Promise<void>;
}

const UpsertModalPictures: React.FC<UpsertModalProps> = ({ open, data, onCancel, onSubmit }) => {
  const [form] = Form.useForm();
  useEffect(() => {
    if (!data) {
      form.resetFields();
      form.setFieldsValue({
        thuTuHienThi: 0,
        choPhepBan: true,
        isHot: false,
      });
      return;
    }

    form.setFieldsValue({
      ...data,
      logoUrl: data.medias?.filter((m) => m.mediaType === 'LOGO') ?? [],
      bannerUrl: data.medias?.filter((m) => m.mediaType === 'BANNER') ?? [],
    });
  }, [data, form]);

  const handleOk = async () => {
    const values = await form.validateFields();
    const medias = [...(values.logoUrl ?? []), ...(values.bannerUrl ?? [])];
    await onSubmit({
      ...values,
      medias,
    });
    form.resetFields();
  };

  return (
    <Modal
      title={data ? 'Chỉnh sửa game' : 'Tạo game mới'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      width={650}
      destroyOnClose
      style={{ top: 20 }}
    >
      <Form form={form} layout="vertical" className="ant-form-admin">
        <Form.Item
          name="ten"
          label="Tên game"
          rules={[{ required: true, message: 'Vui lòng nhập tên game' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="code"
          label="Code"
          rules={[
            { required: true, message: 'Vui lòng nhập code' },
            {
              pattern: /^[a-z0-9-]+$/i,
              message: 'Code chỉ nên gồm chữ/số/dấu -',
            },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item name="moTa" label="Mô tả">
          <Input.TextArea rows={3} />
        </Form.Item>
        <Form.Item name="logoUrl" label="Logo">
          <ImageUpload mediaType="LOGO" />
        </Form.Item>

        <Form.Item name="bannerUrl" label="Banner URL">
          <ImageUpload mediaType="BANNER" />
        </Form.Item>

        <Form.Item name="thuTuHienThi" label="Thứ tự hiển thị" rules={[{ required: true }]}>
          <InputNumber min={0} style={{ width: '100%' }} />
        </Form.Item>

        <Space style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Form.Item name="choPhepBan" label="Cho phép bán" valuePropName="checked">
            <Switch />
          </Form.Item>

          <Form.Item name="isHot" label="Is Hot" valuePropName="checked">
            <Switch />
          </Form.Item>
        </Space>
      </Form>
    </Modal>
  );
};

export default UpsertModalPictures;
