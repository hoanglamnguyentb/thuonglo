/* eslint-disable @next/next/no-img-element */
'use client';
import authService, { LoginRequest } from '@/services/auth/auth.service';
import { setLogin } from '@/store/auth/AuthSlice';
import { AppDispatch } from '@/store/store';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Alert, Button, Form, Input } from 'antd';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import Container from '../../(pages)/components/container/Container';
import ContainerFluid from '../../(pages)/components/container/ContainerFluid';

const LoginPage = () => {
  const router = useRouter();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string>('');
  const dispatch = useDispatch<AppDispatch>();

  const onFinish = async (loginForm: LoginRequest) => {
    setLoading(true);
    try {
      const data = await authService.login(loginForm);

      if (data.status) {
        dispatch(setLogin(data));
        router.push('/home');
      } else {
        setMessage(data.message || 'Tài khoản hoặc mật khẩu không đúng');
      }
    } catch {
      setMessage('Tài khoản hoặc mật khẩu không đúng');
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
        <h1 className="text-xl sm:text-2xl md:text-3xl uppercase text-center">
          Đăng nhập <span className="text-primary">tài khoản</span>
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
              label={<span className="text-white">Tài khoản</span>}
              name="userName"
              rules={[{ required: true, message: 'Vui lòng nhập tài khoản' }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Tên đăng nhập" />
            </Form.Item>

            <Form.Item
              label={<span className="text-white">Mật khẩu</span>}
              name="password"
              rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="Mật khẩu" />
            </Form.Item>

            <Button type="primary" htmlType="submit" className="w-full mt-8!" loading={loading}>
              Đăng nhập
            </Button>

            {/* Register */}
            <div className="text-center mt-6 text-xs sm:text-sm text-white">
              Chưa có tài khoản?{' '}
              <Button
                type="text"
                className="text-primary! hover:underline px-1"
                onClick={() => router.push('/register')}
              >
                Đăng ký ngay
              </Button>
            </div>
          </Form>
        </div>
      </Container>
    </ContainerFluid>
  );
};

export default LoginPage;
