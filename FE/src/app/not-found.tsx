'use client';
import { Form, Image } from 'antd';
import { useState } from 'react';
import { AppDispatch } from '@/store/store';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import Container from './(pages)/components/container/Container';
import ContainerFluid from './(pages)/components/container/ContainerFluid';

const Error = () => {
  const router = useRouter();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string>('');
  const dispatch = useDispatch<AppDispatch>();

  return (
    <ContainerFluid img="/img/BG6.png">
      <Container className="py-20 flex items-center flex-col gap-4 h-screen">
        <div>
          <img src="/img/logo-shopacc.png" className="h-20" alt="Not found" />
        </div>
        <div className="text-3xl uppercase">
          40<span className="text-primary">4</span>
        </div>
        <p className="text-center leading-7">
          Không tìm thấy trang <br />
          Trang bạn đang truy cập không tồn tại hoặc đã bị xóa
        </p>
        <p></p>
        <Link
          href="/"
          className="inline-block bg-red-600 hover:bg-red-700 transition text-white font-semibold px-8 py-3 rounded-lg"
        >
          Quay về trang chủ
        </Link>
      </Container>
    </ContainerFluid>
  );
};

export default Error;
