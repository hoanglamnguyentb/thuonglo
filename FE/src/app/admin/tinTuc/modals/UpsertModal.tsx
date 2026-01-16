'use client';

import ImageUpload from '@/components/common/ImageUpload';
import TrangThaiTinTucConstant from '@/constants/TrangThaiTinTucConstant';
import { ITinTucDto } from '@/services/tinTuc/tinTuc.service';
import { createSlug } from '@/utils/slugUtil';
import { DatePicker, Form, Input, Modal, Select } from 'antd';
import dayjs from 'dayjs';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import 'react-quill/dist/quill.snow.css';

// ⚠️ Quill phải dynamic import để tránh SSR lỗi
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

interface UpsertModalProps {
  open: boolean;
  data: ITinTucDto | null;
  loaiTinTuc?: 'NEWS' | 'FAQ';
  onCancel: () => void;
  onSubmit: (values: any) => Promise<void>;
}

const UpsertModal: React.FC<UpsertModalProps> = ({
  open,
  data,
  loaiTinTuc,
  onCancel,
  onSubmit,
}) => {
  const [form] = Form.useForm();
  const [isSlugTouched, setIsSlugTouched] = useState(false);

  useEffect(() => {
    if (!data) {
      form.resetFields();
      form.setFieldsValue({
        loaiTinTuc,
        trangThai: TrangThaiTinTucConstant.PUBLISHED,
        thoiGianXuatBan: dayjs(),
      });
      setIsSlugTouched(false);
      return;
    }

    form.setFieldsValue({
      ...data,
      thoiGianXuatBan: data.thoiGianXuatBan ? dayjs(data.thoiGianXuatBan) : null,
      anhBia: data.medias?.filter((m) => m.mediaType === 'TINTUC') ?? [],
    });
    setIsSlugTouched(true);
  }, [data, form, loaiTinTuc]);

  /** Auto-generate slug khi nhập tiêu đề */
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (!isSlugTouched) {
      form.setFieldValue('slug', createSlug(value));
    }
  };

  const handleOk = async () => {
    const values = await form.validateFields();
    const medias = [...(values.anhBia ?? [])];

    await onSubmit({
      ...values,
      thoiGianXuatBan: values.thoiGianXuatBan?.toISOString(),
      medias,
    });

    form.resetFields();
  };

  return (
    <Modal
      title={data ? 'Chỉnh sửa tin tức' : 'Tạo tin tức mới'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      width={900}
      destroyOnClose
      style={{ top: 20 }}
    >
      <Form form={form} layout="vertical" className="ant-form-admin">
        {/* Loại tin tức */}
        <Form.Item
          name="loaiTinTuc"
          label="Loại nội dung"
          rules={[{ required: true, message: 'Vui lòng chọn loại nội dung' }]}
        >
          <Select
            placeholder="Chọn loại nội dung"
            options={[
              { label: 'Tin tức', value: 'NEWS' },
              { label: 'Câu hỏi thường gặp', value: 'FAQ' },
            ]}
          />
        </Form.Item>
        {/* Tiêu đề */}
        <Form.Item
          name="tieuDe"
          label="Tiêu đề"
          rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
        >
          <Input onChange={handleTitleChange} />
        </Form.Item>

        {/* Slug */}
        <Form.Item
          name="slug"
          label="Slug"
          rules={[
            { required: true, message: 'Vui lòng nhập slug' },
            {
              pattern: /^[a-z0-9-]+$/,
              message: 'Slug chỉ gồm chữ thường, số và dấu -',
            },
          ]}
        >
          <Input onChange={() => setIsSlugTouched(true)} />
        </Form.Item>

        {/* Nội dung - Quill */}
        <Form.Item
          name="noiDung"
          label="Nội dung"
          rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}
        >
          <ReactQuill
            theme="snow"
            modules={{
              toolbar: [
                [{ header: [1, 2, 3, false] }],
                ['bold', 'italic', 'underline', 'strike'],
                [{ list: 'ordered' }, { list: 'bullet' }],
                ['link', 'image'],
                ['clean'],
              ],
            }}
          />
        </Form.Item>

        {/* Ảnh bìa */}
        <Form.Item name="anhBia" label="Ảnh bìa">
          <ImageUpload mediaType="TINTUC" />
        </Form.Item>

        {/* Tác giả */}
        <Form.Item name="tacGia" label="Tác giả">
          <Input />
        </Form.Item>

        {/* Thời gian xuất bản */}
        <Form.Item name="thoiGianXuatBan" label="Thời gian xuất bản" rules={[{ required: true }]}>
          <DatePicker showTime style={{ width: '100%' }} format="DD/MM/YYYY HH:mm" />
        </Form.Item>

        {/* Trạng thái */}
        <Form.Item name="trangThai" label="Trạng thái" rules={[{ required: true }]}>
          <Select options={TrangThaiTinTucConstant.getDropdownList()} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UpsertModal;
