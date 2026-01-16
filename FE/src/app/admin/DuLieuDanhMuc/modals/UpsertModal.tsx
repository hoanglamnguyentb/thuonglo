'use client';

import { Form, Input, Modal, Row, Col, TreeSelect } from 'antd';
import React, { useEffect, useMemo, useRef } from 'react';
import TextArea from 'antd/es/input/TextArea';
import dynamic from 'next/dynamic';
import { DropdownOptionTree } from '@/types/general';
import {
  IDM_DuLieuDanhMucDto,
  IUpsertDM_DuLieuDanhMucRequest,
} from '@/services/duLieuDanhMuc/duLieuDanhMuc.service';

const QuillEditor = dynamic(() => import('react-quill-new'), { ssr: false });

interface Props {
  open: boolean;
  groupId: string;
  data: IDM_DuLieuDanhMucDto | null;
  departmentDropdown: DropdownOptionTree[];
  onCancel: () => void;
  onSubmit: (values: IUpsertDM_DuLieuDanhMucRequest) => Promise<void>;
}

const UpsertModal: React.FC<Props> = ({
  open,
  groupId,
  data,
  departmentDropdown,
  onCancel,
  onSubmit,
}) => {
  const [form] = Form.useForm();
  const quillRef = useRef<any>(null);

  useEffect(() => {
    if (!data) {
      form.resetFields();
      form.setFieldValue('groupId', groupId);
      return;
    }

    form.setFieldsValue({
      ...data,
      groupId,
    });
  }, [data, groupId, form]);

  const imageHandler = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.click();

    input.onchange = async () => {
      if (!input.files?.length) return;
      const formData = new FormData();
      formData.append('Files', input.files[0]);
      formData.append('FileType', 'QuillImage');
    };
  };

  const modules = useMemo(
    () => ({
      toolbar: {
        handlers: { image: imageHandler },
      },
    }),
    []
  );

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
      title={data ? 'Chỉnh sửa danh mục' : 'Thêm mới danh mục'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      width="50%"
      destroyOnClose
    >
      <Form layout="vertical" form={form}>
        <Form.Item name="groupId" hidden initialValue={groupId}>
          <Input />
        </Form.Item>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item label="Mã danh mục" name="code" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="Tên danh mục" name="name" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item label="Thứ tự" name="priority">
              <Input type="number" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="Đơn vị" name="donViId">
              <TreeSelect allowClear treeDefaultExpandAll treeData={departmentDropdown} />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item label="Ghi chú" name="note">
          <TextArea />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UpsertModal;
