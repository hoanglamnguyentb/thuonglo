/* eslint-disable @next/next/no-img-element */
'use client';
import notificationService from '@/services/notification/notification.service';
import { setLogout } from '@/store/auth/AuthSlice';
import { useSelector } from '@/store/hooks';
import { setUnreadCount } from '@/store/notification/notificationSlice';
import { AppDispatch } from '@/store/store';
import {
  CloseOutlined,
  HistoryOutlined,
  LockOutlined,
  LogoutOutlined,
  MenuOutlined,
  NotificationOutlined,
  ProfileOutlined,
  ShoppingCartOutlined,
  SwapOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Badge, Drawer, Dropdown, Menu, MenuProps } from 'antd';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import PolygonButton from './buttons/PolygonButton';
import Container from './container/Container';
import ContainerFluid from './container/ContainerFluid';

const menus = [
  { label: 'TRANG CHỦ', path: '/home' },
  { label: 'ACCOUNT', path: '/account' },
  { label: 'MIDMAN', path: '/midman' },
  { label: 'THÔNG TIN CHỦ SHOP', path: '/thong-tin-chu-shop' },
  { label: 'HƯỚNG DẪN', path: '/faq/huong-dan-mua-acc' },
];

const AppHeader = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const pathname = usePathname();

  const user = useSelector((state) => state.auth.User);
  const unreadCount = useSelector((state) => state.notification.unreadCount);

  const [openDrawer, setOpenDrawer] = useState(false);
  const [openUserDrawer, setOpenUserDrawer] = useState(false);
  const [hideHeader, setHideHeader] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  const isActive = (path: string) => pathname === path || pathname.startsWith(path + '/');

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        // scroll xuống
        setHideHeader(true);
      } else {
        // scroll lên
        setHideHeader(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  // Fetch unread notification count
  useEffect(() => {
    if (!user) return;

    const fetchUnreadCount = async () => {
      try {
        const res = await notificationService.getUnreadCount({
          pageIndex: 1,
          pageSize: 1,
        });
        if (res.status) {
          dispatch(setUnreadCount(res.data.totalCount || 0));
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchUnreadCount();
  }, [user, dispatch]);

  // Dropdown user menu
  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <ProfileOutlined />,
      label: 'Thông tin tài khoản',
      onClick: () => router.push('/thong-tin-ca-nhan'),
    },
    {
      key: 'notification',
      icon: <NotificationOutlined />,
      label: (
        <Badge count={unreadCount} offset={[10, 0]}>
          <span className="text-white lg:text-[#000000e0]">Thông báo</span>
        </Badge>
      ),
      onClick: () => router.push('/thong-tin-ca-nhan?tab=notification'),
    },
    {
      key: 'cart',
      icon: <ShoppingCartOutlined />,
      label: 'Giỏ hàng',
      onClick: () => router.push('/gio-hang'),
    },
    {
      key: 'compare',
      icon: <SwapOutlined />,
      label: 'So sánh',
      onClick: () => router.push('/so-sanh'),
    },
    { type: 'divider' },
    {
      key: 'history',
      icon: <HistoryOutlined />,
      label: 'Lịch sử giao dịch',
      onClick: () => router.push('/thong-tin-ca-nhan?tab=transaction-history'),
    },
    {
      key: 'purchased',
      icon: <ShoppingCartOutlined />,
      label: 'Tài khoản đã mua',
      onClick: () => router.push('/thong-tin-ca-nhan?tab=purchased-account'),
    },
    // {
    //   key: 'deposit',
    //   icon: <DollarOutlined />,
    //   label: 'Nạp tiền',
    //   onClick: () => router.push('/nap-tien'),
    // },
    { type: 'divider' },
    {
      key: 'change-password',
      icon: <LockOutlined />,
      label: 'Đổi mật khẩu',
      onClick: () => router.push('/thong-tin-ca-nhan?tab=change-password'),
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Đăng xuất',
      danger: true,
      onClick: () => {
        dispatch(setLogout());
        router.push('/login');
      },
    },
  ];

  // Mobile Drawer menu
  const mobileMenuItems = menus.map((m) => ({
    key: m.path,
    label: m.label,
  }));

  return (
    <>
      <ContainerFluid
        className={`
          fixed! top-0 left-0 w-full
          bg-black lg:bg-linear-to-r! lg:from-black lg:via-primary lg:to-black
          z-50 py-0!
          transition-transform duration-300 ease-in-out
          ${hideHeader ? '-translate-y-full' : 'translate-y-0'}
        `}
      >
        <Container className="relative flex items-center h-20">
          {/* Shape */}
          <div
            className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 h-full w-7/12 bg-black"
            style={{
              clipPath: 'polygon(0% 0%, 100% 0%, 95% 100%, 5% 100%)',
            }}
          />

          {/* Logo */}
          <Link href="/" className="shrink-0 z-10 block">
            <div className="relative h-[50px] sm:h-14 md:h-16 w-auto">
              <img src="/img/logo-shopacc.png" alt="Logo" className="h-[50px] sm:h-14 md:h-16" />
            </div>
          </Link>

          {/* Desktop menu */}
          <nav className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:flex space-x-10 text-white font-semibold text-sm z-10">
            {menus.map((menu) => (
              <Link
                key={menu.path}
                href={menu.path}
                className={`relative pb-1 ${
                  isActive(menu.path) ? 'text-primary after:scale-x-100' : 'text-white'
                }
                after:content-['']
                after:absolute
                after:left-1/2
                after:bottom-0
                after:h-0.5
                after:w-full
                after:bg-current
                after:scale-x-0
                after:-translate-x-1/2
                after:transition-transform
                hover:after:scale-x-100`}
              >
                {menu.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center ml-auto z-10">
            {user ? (
              <>
                {/* Mobile User Button */}
                <PolygonButton
                  bg="bg-black"
                  border="bg-primary"
                  shadow="bg-none"
                  onClick={() => setOpenUserDrawer(true)}
                  className="block lg:hidden"
                >
                  <div className="relative z-10 flex items-center justify-center">
                    <UserOutlined className="text-white" />
                    <Badge count={unreadCount} className="absolute -top-2 right-1" size="small" />
                  </div>
                </PolygonButton>

                <div className="hidden lg:block">
                  <PolygonButton
                    bg="bg-black"
                    border="bg-primary"
                    shadow="bg-none"
                    onClick={() => router.push('/gio-hang')}
                    title="Giỏ hàng"
                  >
                    <div className="relative z-10 flex items-center justify-center">
                      <ShoppingCartOutlined className="text-white" />
                    </div>
                  </PolygonButton>
                  <PolygonButton
                    bg="bg-black"
                    border="bg-primary"
                    shadow="bg-none"
                    onClick={() => router.push('/thong-tin-ca-nhan?tab=notification')}
                    title="Thông báo"
                  >
                    <div className="relative z-10 flex items-center justify-center">
                      <NotificationOutlined className="text-white" />
                      <Badge count={unreadCount} className="absolute! -top-2 -right-4" />
                    </div>
                  </PolygonButton>
                  <Dropdown
                    menu={{ items: userMenuItems }}
                    trigger={['click']}
                    placement="bottomRight"
                  >
                    <PolygonButton
                      bg="bg-black"
                      border="bg-primary"
                      shadow="bg-none"
                      title="Thông tin cá nhân"
                    >
                      <div className="relative z-10 flex items-center justify-center">
                        <UserOutlined className="text-white" />
                      </div>
                    </PolygonButton>
                  </Dropdown>
                </div>
              </>
            ) : (
              <>
                <PolygonButton onClick={() => router.push('/login')}>ĐĂNG NHẬP</PolygonButton>
                <PolygonButton onClick={() => router.push('/register')}>ĐĂNG KÝ</PolygonButton>
              </>
            )}

            {/* Hamburger */}
            <button
              className="lg:hidden text-white text-xl border border-primary rounded-md p-2 bg-primary/45 ml-2!"
              onClick={() => setOpenDrawer(true)}
            >
              <MenuOutlined />
            </button>
          </div>
        </Container>
      </ContainerFluid>

      {/* Mobile Drawer */}
      <Drawer
        placement="left"
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
        closable={false}
        width={280}
        styles={{
          body: {
            background: '#111',
            padding: 12,
          },
        }}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-white text-lg font-semibold">Menu</span>
          <button onClick={() => setOpenDrawer(false)} className="text-white text-xl">
            <CloseOutlined />
          </button>
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[pathname]}
          items={mobileMenuItems}
          onClick={({ key }) => {
            router.push(key);
            setOpenDrawer(false);
          }}
          className="bg-transparent"
        />
      </Drawer>

      <Drawer
        placement="right"
        open={openUserDrawer}
        onClose={() => setOpenUserDrawer(false)}
        closable={false}
        width={280}
        styles={{
          body: {
            background: '#111',
            padding: 12,
          },
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-white text-lg font-semibold">Tài khoản</span>
          <button onClick={() => setOpenUserDrawer(false)} className="text-white text-xl">
            <CloseOutlined />
          </button>
        </div>

        <Menu
          theme="dark"
          mode="inline"
          items={userMenuItems}
          onClick={() => setOpenUserDrawer(false)}
          className="bg-transparent user-drawer-menu"
        />
      </Drawer>
    </>
  );
};

export default AppHeader;
