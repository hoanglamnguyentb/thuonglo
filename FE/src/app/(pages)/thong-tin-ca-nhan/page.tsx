'use client';

import { setLogout } from '@/store/auth/AuthSlice';
import { AppDispatch } from '@/store/store';
import {
  DollarOutlined,
  HistoryOutlined,
  LockOutlined,
  LogoutOutlined,
  NotificationOutlined,
  ShoppingCartOutlined,
  UserOutlined,
  MenuOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Button, Drawer, Layout, Menu } from 'antd';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import ContainerFluid from '../components/container/ContainerFluid';
import DoiMatKhau from './components/DoiMatKhau';
import HoSo from './components/HoSo';
import LichSuBienDongSoDu from './components/LichSuBienDongSoDu';
import LichSuGiaoDich from './components/LichSuGiaoDich';
import NapTien from './components/NapTien';
import TaiKhoanDaMua from './components/TaiKhoanDaMua';
import ThongBao from './components/ThongBao';
import { useRouter, useSearchParams } from 'next/navigation';
import Container from '../components/container/Container';

const { Content, Sider } = Layout;

const ThongTinCaNhanPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') || 'profile';

  const [selectedKey, setSelectedKey] = useState(tab);
  const [openMobileMenu, setOpenMobileMenu] = useState(false);

  /* MENU ITEMS */
  const menuItems: MenuProps['items'] = [
    {
      type: 'group',
      label: 'Menu tài khoản',
      children: [
        { key: 'profile', icon: <UserOutlined />, label: 'Hồ sơ' },
        {
          key: 'notification',
          icon: <NotificationOutlined />,
          label: 'Thông báo',
        },
        {
          key: 'change-password',
          icon: <LockOutlined />,
          label: 'Đổi mật khẩu',
        },
      ],
    },
    { type: 'divider' },
    {
      type: 'group',
      label: 'Menu giao dịch',
      children: [
        {
          key: 'transaction-history',
          icon: <HistoryOutlined />,
          label: 'Lịch sử giao dịch',
        },
        {
          key: 'purchased-account',
          icon: <ShoppingCartOutlined />,
          label: 'Tài khoản đã mua',
        },
      ],
    },
    { type: 'divider' },
    { key: 'logout', icon: <LogoutOutlined />, label: 'Đăng xuất' },
  ];

  const handleMenuClick = (key: string) => {
    setSelectedKey(key);
    setOpenMobileMenu(false);

    if (key === 'logout') {
      dispatch(setLogout());
      router.push('/home');
    }

    if (key === 'topup') {
      router.push('/nap-tien');
    }
  };

  const renderContent = (key: string) => {
    switch (key) {
      case 'profile':
        return <HoSo />;
      case 'notification':
        return <ThongBao />;
      case 'change-password':
        return <DoiMatKhau />;
      case 'transaction-history':
        return <LichSuGiaoDich />;
      case 'purchased-account':
        return <TaiKhoanDaMua />;
      case 'balance-history':
        return <LichSuBienDongSoDu />;
      default:
        return <div>Không tìm thấy nội dung</div>;
    }
  };

  return (
    <ContainerFluid img="/img/bg5.png">
      <Container>
        <Layout
          className="rounded-lg overflow-hidden border border-red-600"
          style={{ background: '#111' }}
        >
          {/* ===== DESKTOP SIDER ===== */}
          <Sider width={200} style={{ background: '#111' }} className="hidden lg:block">
            <Menu
              theme="dark"
              mode="inline"
              selectedKeys={[selectedKey]}
              items={menuItems}
              onClick={({ key }) => handleMenuClick(key)}
            />
          </Sider>

          {/* ===== CONTENT ===== */}
          <Layout>
            <Content
              style={{
                padding: '16px 16px 48px 16px',
                minHeight: 'calc(100vh - 559px)',
                background: '#111',
                color: 'white',
              }}
              // className="h-[calc(100vh-100px)]"
            >
              {renderContent(selectedKey)}
            </Content>
          </Layout>
        </Layout>

        {/* ===== MOBILE DRAWER ===== */}
        <Drawer
          placement="left"
          open={openMobileMenu}
          onClose={() => setOpenMobileMenu(false)}
          closable={false}
          styles={{
            body: {
              padding: 10,
              background: '#111',
            },
          }}
        >
          {/* Custom Header */}

          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[selectedKey]}
            items={menuItems}
            onClick={({ key }) => handleMenuClick(key)}
          />
        </Drawer>
      </Container>
      {/* Mobile menu button */}
      <button
        onClick={() => setOpenMobileMenu(true)}
        className="
                  hidden
                  fixed
                  bottom-6
                  right-6
                  z-50

                  w-14
                  h-14
                  rounded-full

                  bg-gradient-to-br
                  from-red-600
                  to-red-800

                  text-white
                  shadow-lg
                  shadow-red-500/40

                  flex
                  items-center
                  justify-center

                  transition
                  active:scale-95
                "
      >
        <MenuOutlined className="text-xl" />
      </button>
    </ContainerFluid>
  );
};

export default ThongTinCaNhanPage;
