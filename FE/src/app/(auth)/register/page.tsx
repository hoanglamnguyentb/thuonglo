/* eslint-disable @next/next/no-img-element */
'use client';
import authService, { RegisterRequest } from '@/services/auth/auth.service';
import { setLogin } from '@/store/auth/AuthSlice';
import { AppDispatch } from '@/store/store';
import { LockOutlined, MailOutlined, PhoneOutlined, UserOutlined } from '@ant-design/icons';
import { Alert, Button, Form, Image, Input } from 'antd';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import Container from '../../(pages)/components/container/Container';
import ContainerFluid from '../../(pages)/components/container/ContainerFluid';

const RegisterPage = () => {
  const router = useRouter();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string>('');
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const ref = localStorage.getItem('referralCode');
    if (ref) {
        form.setFieldsValue({ referralCode: ref });
    }
  }, [form]);

  const onFinish = async (registerForm: RegisterRequest) => {
    setLoading(true);
    try {
      const data = await authService.register(registerForm);

      if (data.status) {
        dispatch(setLogin(data));
        router.push('/home');
      } else {
        setMessage(data.message || 'Đăng ký thất bại');
      }
    } catch {
      setMessage('Đăng ký thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ContainerFluid img="/img/bg-login.jpg" className="p-0!">
      <Container className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 gap-6">
        {/* Logo */}
        <img src="/img/logo-shopacc.png" alt="logo" className="h-14 sm:h-16 md:h-20" />

        {/* Title */}
        <h1 className="text-xl sm:text-2xl md:text-3xl uppercase text-white text-center">
          Đăng ký <span className="text-primary">tài khoản</span>
        </h1>

        {/* Error */}
        {message && (
          <Alert
            type="error"
            showIcon
            message={message}
            className="w-full max-w-md text-sm sm:text-base"
          />
        )}

        {/* Form */}
        <div className="w-full max-w-md sm:max-w-lg bg-black/30 rounded-xl p-4 sm:p-6 md:p-8">
          <Form layout="vertical" size="large" form={form} onFinish={onFinish}>
            <Form.Item
              label={<span className="text-white">Tên đăng nhập</span>}
              name="userName"
              rules={[{ required: true, message: 'Nhập tên đăng nhập' }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Nhập tên đăng nhập" />
            </Form.Item>

            <Form.Item
              label={<span className="text-white">Email</span>}
              name="email"
              rules={[
                { required: true, message: 'Nhập email' },
                { type: 'email', message: 'Email không hợp lệ' },
              ]}
            >
              <Input prefix={<MailOutlined />} placeholder="example@email.com" />
            </Form.Item>
            <Form.Item
              label={<span className="text-white">Số điện thoại</span>}
              name="phoneNumber"
              rules={[
                { required: true, message: 'Nhập số điện thoại' },
                {
                  pattern: /^(0|\+84)[0-9]{9}$/,
                  message: 'Số điện thoại không hợp lệ',
                },
              ]}
            >
              <Input prefix={<PhoneOutlined />} placeholder="VD: 098xxxxxxx" />
            </Form.Item>

            <Form.Item
              label={<span className="text-white">Mã giới thiệu (Tùy chọn)</span>}
              name="referralCode"
            >
              <Input placeholder="Nhập mã giới thiệu" />
            </Form.Item>

            <Form.Item
              label={<span className="text-white">Mật khẩu</span>}
              name="password"
              rules={[{ required: true, message: 'Nhập mật khẩu' }]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="Nhập mật khẩu" />
            </Form.Item>

            <Form.Item
              label={<span className="text-white">Nhập lại mật khẩu</span>}
              name="confirmPassword"
              dependencies={['password']}
              rules={[
                { required: true, message: 'Nhập lại mật khẩu' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Mật khẩu không khớp'));
                  },
                }),
              ]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="Nhập lại mật khẩu" />
            </Form.Item>

            <Button type="primary" htmlType="submit" className="w-full mt-8!" loading={loading}>
              Đăng ký
            </Button>

            {/* Login */}
            <div className="text-center mt-6 text-xs sm:text-sm text-white">
              Đã có tài khoản?{' '}
              <Button
                type="text"
                className="text-primary! hover:underline px-1"
                onClick={() => router.push('/login')}
              >
                Đăng nhập
              </Button>
            </div>
          </Form>
        </div>
      </Container>
    </ContainerFluid>
  );
};

export default RegisterPage;
