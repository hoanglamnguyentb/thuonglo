'use client';

import React, { useEffect, useState } from 'react';
import { Modal, Form, Input, InputNumber, Select, Switch, Row, Col, Tabs } from 'antd';

import taiKhoanService, { ITaiKhoanDto } from '@/services/taiKhoan/taiKhoan.service';
import ImageUpload from '@/components/common/ImageUpload';
import PlatformConstant from '@/constants/PlatformConstant ';
import KhuVucConstant from '@/constants/KhuVucConstant ';
import RankConstant from '@/constants/RankConstant ';
import TrangThaiTaiKhoanConstant from '@/constants/TrangThaiTaiKhoanConstant';
import CustomCard from '@/components/shared-components/CustomCard';

interface UpsertModalTaiKhoanProps {
  open: boolean;
  data: ITaiKhoanDto | null;
  game?: string | null;
  onCancel: () => void;
  onSubmit: (values: any) => Promise<boolean>;
}

const UpsertModalTaiKhoan: React.FC<UpsertModalTaiKhoanProps> = ({
  open,
  data,
  game,
  onCancel,
  onSubmit,
}) => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const isValorant = (gameCode?: string | null) => gameCode?.toUpperCase().includes('VALORANT');

  const isDeltaForce = (gameCode?: string | null) =>
    gameCode?.toUpperCase().includes('DELTA_FORCE');

  useEffect(() => {
    if (!data) {
      form.resetFields();
      form.setFieldsValue({
        daTraThongTin: false,
        trangThai: TrangThaiTaiKhoanConstant.DANG_BAN,
        hinhAnh: [],
      });
      return;
    }

    form.setFieldsValue({
      ...data,
      hinhAnh: data.medias?.filter((m) => m.mediaType === 'HINHANH') ?? [],
    });
  }, [data, form]);

  const handleOk = async () => {
    try {
      setLoading(true);

      const values = await form.validateFields();
      console.log('values ->>', values);

      const medias = [...(values.hinhAnh ?? [])];

      const success = await onSubmit({
        ...values,
        medias,
      });

      if (success) {
        form.resetFields();
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title={data ? 'Chỉnh sửa tài khoản' : 'Tạo tài khoản mới'}
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      confirmLoading={loading}
      width={950}
      style={{ top: 20 }}
      destroyOnClose
    >
      <Form form={form} layout="vertical" className="ant-form-admin">
        <Tabs defaultActiveKey="1">
          {/* ================= TAB 1: THÔNG TIN CHUNG ================= */}
          <Tabs.TabPane tab="Thông tin chung" key="1">
            <Row gutter={[16, 0]}>
              <Col span={24}>
                <Form.Item name="gameCode" label="Game" initialValue={data ? data.gameCode : game}>
                  <Input disabled />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  name="code"
                  label="Mã tài khoản"
                  rules={[{ required: true, message: 'Vui lòng nhập mã tài khoản' }]}
                >
                  <Input placeholder="ACC-001" />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item name="trangThai" label="Trạng thái" rules={[{ required: true }]}>
                  <Select options={TrangThaiTaiKhoanConstant.getDropdownList()} />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item name="giaGoc" label="Giá gốc" rules={[{ required: true }]}>
                  <InputNumber
                    min={0}
                    style={{ width: '100%' }}
                    formatter={(v) => (v ? `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : '')}
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item name="giaKhuyenMai" label="Giá khuyến mãi">
                  <InputNumber
                    min={0}
                    style={{ width: '100%' }}
                    formatter={(v) => (v ? `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : '')}
                  />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item name="moTa" label="Mô tả">
                  <Input.TextArea rows={3} />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item name="skinDao" label="Skin dao">
                  <InputNumber min={0} style={{ width: '100%' }} />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item name="skinSung" label="Skin súng">
                  <InputNumber min={0} style={{ width: '100%' }} />
                </Form.Item>
              </Col>
            </Row>
          </Tabs.TabPane>

          {/* ================= TAB 2: HÌNH ẢNH ================= */}
          <Tabs.TabPane tab="Hình ảnh" key="2">
            <Form.Item name="hinhAnh" label="Danh sách hình ảnh">
              <ImageUpload multiple maxCount={20} mediaType="HINHANH" />
            </Form.Item>
          </Tabs.TabPane>

          {/* ================= TAB 3: BÀN GIAO ================= */}
          <Tabs.TabPane tab="Thông tin bàn giao" key="3">
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="loginUser" label="Login User">
                  <Input autoComplete="off" />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item name="loginPassword" label="Login Password">
                  <Input.Password autoComplete="new-password" />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item name="email" label="Email">
                  <Input autoComplete="off" />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item name="emailPassword" label="Email Password">
                  <Input.Password autoComplete="new-password" />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item name="thongTinKhac" label="Thông tin khác">
                  <Input.TextArea rows={4} placeholder="2FA, backup codes, ..." />
                </Form.Item>
              </Col>
            </Row>
          </Tabs.TabPane>

          {/* ================= TAB 4: THÔNG TIN GAME ================= */}
          <Tabs.TabPane tab="Thông tin game" key="4">
            <Row gutter={16}>
              {isValorant(data?.gameCode ?? game) && (
                <>
                  <Col span={12}>
                    <Form.Item name="platForm" label="Platform">
                      <Select options={PlatformConstant.getDropdownList()} />
                    </Form.Item>
                  </Col>

                  <Col span={12}>
                    <Form.Item name="khuVuc" label="Khu vực">
                      <Select options={KhuVucConstant.getDropdownList()} />
                    </Form.Item>
                  </Col>

                  <Col span={12}>
                    <Form.Item name="rank" label="Rank">
                      <Select options={RankConstant.getDropdownList()} />
                    </Form.Item>
                  </Col>

                  <Col span={12}>
                    <Form.Item name="level" label="Level">
                      <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                  </Col>

                  <Col span={12}>
                    <Form.Item name="vp" label="VP">
                      <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                  </Col>

                  <Col span={12}>
                    <Form.Item name="battlePass" label="Battle Pass">
                      <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                  </Col>
                </>
              )}

              {isDeltaForce(data?.gameCode ?? game) && (
                <>
                  <Col span={24}>
                    <h4>Delta Force</h4>
                  </Col>

                  <Col span={12}>
                    <Form.Item name="levelChienDich" label="Level chiến dịch">
                      <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                  </Col>

                  <Col span={12}>
                    <Form.Item name="levelChienTruong" label="Level chiến trường">
                      <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                  </Col>
                </>
              )}
            </Row>
          </Tabs.TabPane>

          {/* ================= TAB 5: QUẢN LÝ ================= */}
          <Tabs.TabPane tab="Quản lý" key="5">
            <Form.Item name="daTraThongTin" label="Đã trả thông tin" valuePropName="checked">
              <Switch disabled />
            </Form.Item>
          </Tabs.TabPane>
        </Tabs>
      </Form>
    </Modal>
  );
};

export default UpsertModalTaiKhoan;
