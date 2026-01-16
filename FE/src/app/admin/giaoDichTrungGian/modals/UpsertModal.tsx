'use client';

import React, { useEffect, useState } from 'react';
import { Modal, Form, Input, InputNumber, Select, Row, Col } from 'antd';
import { IGiaoDichTrungGianDto } from '@/services/giaoDichTrungGian/giaoDichTrungGian.service';
import CustomCard from '@/components/shared-components/CustomCard';
import TrangThaiGDTGConstant from '@/constants/TrangThaiGDTGConstant';
import { InfoCircleOutlined, UserOutlined, ShopOutlined, BankOutlined } from '@ant-design/icons';
import { midmanList } from '@/configs/midman.config';

interface UpsertModalProps {
  open: boolean;
  data: IGiaoDichTrungGianDto | null;
  onCancel: () => void;
  onSubmit: (values: any) => Promise<void>;
}

const UpsertModal: React.FC<UpsertModalProps> = ({ open, data, onCancel, onSubmit }) => {
  const [form] = Form.useForm();
  const soTien = Form.useWatch('soTien', form);
  const phiTrungGian = Form.useWatch('phiTrungGian', form);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const total = (soTien || 0) + (phiTrungGian || 0);
    form.setFieldsValue({ tongTien: total });
  }, [soTien, phiTrungGian, form]);

  useEffect(() => {
    const phi = calcPhiTrungGian(soTien || 0);
    const total = (soTien || 0) + phi;

    form.setFieldsValue({
      phiTrungGian: phi,
      tongTien: total,
    });
  }, [soTien, form]);

  const calcPhiTrungGian = (soTien: number = 0) => {
    if (soTien <= 0) return 0;
    const block = Math.floor(soTien / 500_000);
    return Math.max(1, block) * 5_000;
  };

  useEffect(() => {
    if (data) {
      form.setFieldsValue(data);
    } else {
      form.resetFields();
      form.setFieldsValue({
        soTien: 0,
        phiTrungGian: 0,
        tongTien: 0,
        trangThaiGiaoDich: 'MOI_TAO',
      });
    }
  }, [data, form]);

  const handleOk = async () => {
    try {
      setLoading(true);
      const values = await form.validateFields();
      await onSubmit(values);
      form.resetFields();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title={data ? 'Chỉnh sửa giao dịch' : 'Tạo giao dịch mới'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      width={900}
      destroyOnClose
      style={{ top: 20 }}
      confirmLoading={loading}
    >
      <Form form={form} layout="vertical" className="ant-form-admin">
        {/* ===== MÃ GIAO DỊCH ===== */}
        <CustomCard
          title="Thông tin chung"
          icon={<InfoCircleOutlined />}
          menuBar={
            <Form.Item
              name="trangThaiGiaoDich"
              label="Trạng thái giao dịch"
              rules={[{ required: true }]}
              layout="horizontal"
              className="m-0! p-0!"
            >
              <Select
                className=" w-[150px]!"
                options={TrangThaiGDTGConstant.getDropdownList()}
                defaultValue={'MOI_TAO'}
              />
            </Form.Item>
          }
        >
          {data ? (
            <Row gutter={16}>
              <Col span={24}>
                <Form.Item name="maGiaoDich" label="Mã giao dịch">
                  <Input disabled={!!data} />
                </Form.Item>
              </Col>
            </Row>
          ) : (
            ''
          )}
          {/* ===== TIỀN ===== */}
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="midmanUid"
                label="Trung gian"
                rules={[{ required: true, message: 'Vui lòng chọn trung gian' }]}
              >
                <Select
                  placeholder="Chọn trung gian"
                  optionFilterProp="label"
                  showSearch
                  options={midmanList.map((m) => ({
                    label: `${m.name} - ${m.username} -${m.uid}`,
                    value: m.uid,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="soTien"
                label="Số tiền"
                rules={[{ required: true, message: 'Vui lòng nhập số tiền' }]}
              >
                <InputNumber
                  min={0}
                  style={{ width: '100%' }}
                  formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item name="phiTrungGian" label="Phí trung gian">
                <InputNumber
                  min={0}
                  style={{ width: '100%' }}
                  formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item name="tongTien" label="Tổng tiền">
                <InputNumber
                  disabled
                  min={0}
                  style={{ width: '100%' }}
                  formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                />
              </Form.Item>
            </Col>
          </Row>

          {/* ===== THÔNG TIN CHUNG ===== */}
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item name="ghiChu" label="Ghi chú">
                <Input.TextArea rows={3} />
              </Form.Item>
            </Col>
          </Row>
        </CustomCard>

        {/* ===== BÊN MUA & BÊN BÁN ===== */}
        <Row gutter={16}>
          {/* ===== BÊN MUA ===== */}
          <Col span={12}>
            <CustomCard title="Bên mua" icon={<UserOutlined />}>
              <Form.Item name="facebookBenMua" label="Facebook bên mua">
                <Input />
              </Form.Item>
              <Form.Item name="tenBenMua" label="Tên bên mua">
                <Input />
              </Form.Item>
              <Form.Item name="uidBenMua" label="UID bên mua">
                <Input disabled />
              </Form.Item>
            </CustomCard>
          </Col>

          {/* ===== BÊN BÁN ===== */}
          <Col span={12}>
            <CustomCard title="Bên bán" icon={<ShopOutlined />}>
              <Form.Item name="facebookBenBan" label="Facebook bên bán">
                <Input />
              </Form.Item>
              <Form.Item name="tenBenBan" label="Tên bên bán">
                <Input />
              </Form.Item>
              <Form.Item name="uidBenBan" label="UID bên bán">
                <Input disabled />
              </Form.Item>
            </CustomCard>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default UpsertModal;
