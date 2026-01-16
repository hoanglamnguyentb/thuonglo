import authService, { ChangePasswordRequest } from '@/services/auth/auth.service';
import { UserOutlined, MailOutlined, LockOutlined } from '@ant-design/icons';
import { Alert, Button, Divider, Form, Input, message } from 'antd';
import form from 'antd/es/form';
import router from 'next/router';
import React, { useState } from 'react';

const DoiMatKhau = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [errMessage, setErrMessage] = useState<string>('');

  const onFinish = async (values: ChangePasswordRequest) => {
    setLoading(true);
    try {
      const data = await authService.changePassword(values);
      if (data.status) {
        message.success('Đổi mật khẩu thành công');
        form.resetFields();
        setErrMessage('');
      } else {
        setErrMessage(data.message || 'Thay đổi mật khẩu không thành công');
      }
    } catch (err) {
      setErrMessage('Thay đổi mật khẩu không thành công');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="text-2xl uppercase">Đổi mật khẩu</div>
      <Divider className="bg-white"></Divider>
      <div
        className="
          mx-auto
          w-full
          sm:w-11/12
          md:w-3/4
          lg:w-1/2
          xl:w-5/12
        "
      >
        {errMessage && (
          <Alert type="error" showIcon message={errMessage} className="mb-3 text-sm sm:text-base" />
        )}
        <Form<ChangePasswordRequest> layout="vertical" size="large" form={form} onFinish={onFinish}>
          {/* Mật khẩu hiện tại */}
          <Form.Item<ChangePasswordRequest>
            className="mb-2!"
            label={<span className="text-white">Mật khẩu hiện tại</span>}
            name="oldPassword"
            rules={[{ required: true, message: 'Nhập mật khẩu hiện tại' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Nhập mật khẩu hiện tại" />
          </Form.Item>

          {/* Mật khẩu mới */}
          <Form.Item<ChangePasswordRequest>
            className="mb-2!"
            label={<span className="text-white">Mật khẩu mới</span>}
            name="newPassword"
            rules={[
              { required: true, message: 'Nhập mật khẩu mới' },
              { min: 6, message: 'Mật khẩu tối thiểu 6 ký tự' },
            ]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Nhập mật khẩu mới" />
          </Form.Item>

          {/* Nhập lại mật khẩu mới */}
          <Form.Item<ChangePasswordRequest>
            className="mb-2!"
            label={<span className="text-white">Nhập lại mật khẩu mới</span>}
            name="confirmPassword"
            dependencies={['newPassword']}
            rules={[
              { required: true, message: 'Nhập lại mật khẩu mới' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('newPassword') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Mật khẩu không khớp'));
                },
              }),
            ]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Nhập lại mật khẩu mới" />
          </Form.Item>

          <Button type="primary" htmlType="submit" className="w-full mt-8!" loading={loading}>
            Đổi mật khẩu
          </Button>
        </Form>
      </div>
    </>
  );
};

export default DoiMatKhau;
