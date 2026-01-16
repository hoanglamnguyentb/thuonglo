import React, { ReactNode, useMemo } from 'react';
import { Menu } from 'antd';
import type { MenuItemType } from 'antd/es/menu/interface';
import Link from 'next/link';
import * as Icons from '@ant-design/icons';

/* ================= MOCK TYPE ================= */

type MenuDataType = {
  id: string;
  name: string;
  url?: string;
  classCss?: string;
  isAccess: boolean;
  listMenu?: MenuDataType[];
};

/* ================= MOCK DATA ================= */

const mockMenuData: MenuDataType[] = [
  {
    id: 'dashboard',
    name: 'Dashboard',
    url: '/admin/dashboard',
    classCss: '<DashboardOutlined />',
    isAccess: true,
  },
  {
    id: 'order',
    name: 'Quản lý giao dịch',
    classCss: '<ShoppingCartOutlined />',
    isAccess: true,
    listMenu: [
      {
        id: 'order-list',
        name: 'Danh sách đơn hàng',
        url: '/admin/donHang',
        isAccess: true,
      },
      {
        id: 'order-report',
        name: 'Giao dịch trung gian',
        url: '/admin/giaoDichTrungGian',
        isAccess: true,
      },
    ],
  },
  {
    id: 'game-account',
    name: 'Game',
    url: '/admin/game',
    classCss: '<PlayCircleOutlined />',
    isAccess: true,
    listMenu: [
      {
        id: 'account-game-list',
        name: 'VALORANT',
        url: '/admin/game/VALORANT',
        isAccess: true,
      },
      {
        id: 'account-game-list-3',
        name: 'VALORANT-MOBILE',
        url: '/admin/game/VALORANT_MOBILE',
        isAccess: true,
      },
      {
        id: 'account-game-list-2',
        name: 'DELTA-FORCE',
        url: '/admin/game/DELTA_FORCE',
        isAccess: true,
      },
    ],
  },
  {
    id: 'tin-tuc',
    name: 'Tin tức',
    url: '/admin/tinTuc',
    classCss: '<FileTextOutlined />',
    isAccess: true,
    listMenu: [
      {
        id: 'faq',
        name: 'Câu hỏi thường gặp',
        url: '/admin/tinTuc/FAQ',
        isAccess: true,
      },
      {
        id: 'news',
        name: 'Tin tức',
        url: '/admin/tinTuc/NEWS',
        isAccess: true,
      },
    ],
  },
  {
    id: 'user-management',
    name: 'Quản lý người dùng',
    url: '/admin/QLNguoiDung',
    classCss: '<UserOutlined />',
    isAccess: true,
  },
  // {
  //   id: 'setting',
  //   name: 'Cài đặt',
  //   url: '/admin/setting',
  //   classCss: '<SettingOutlined />',
  //   isAccess: true,
  // },
];

/* ================= HELPER ================= */

const setDefaultOpen = (key?: string): string[] => {
  if (!key) return [];
  const arr = key.split('-');
  const keyList: string[] = [];
  let current = '';
  arr.forEach((k, i) => {
    current = i === 0 ? k : `${current}-${k}`;
    keyList.push(current);
  });
  return keyList;
};

const getAntdIconByName = (iconString?: string) => {
  if (!iconString) return <Icons.SettingOutlined />;
  const match = iconString.match(/<(\w+)\s*\/>/);
  const iconName = match?.[1];
  const IconComponent = iconName ? (Icons as any)[iconName] : null;
  return IconComponent ? <IconComponent /> : <Icons.QuestionOutlined />;
};

/* ================= MENU ITEM ================= */

type MenuItemProps = {
  title: string;
  path?: string;
  isSubMenu?: boolean;
};

const MenuItem: React.FC<MenuItemProps> = ({ title, path, isSubMenu }) => {
  return (
    <>
      <span style={{ fontWeight: isSubMenu ? 400 : 600 }}>{title}</span>
      {path && <Link href={path} />}
    </>
  );
};

/* ================= BUILD MENU ================= */

const getSideNavMenuItem = (navItem: MenuDataType[], isSubMenu = false): MenuItemType[] => {
  return navItem
    .filter((x) => x.isAccess)
    .map((nav) => ({
      key: nav.id,
      icon: !isSubMenu ? getAntdIconByName(nav.classCss) : undefined,
      label: (
        <MenuItem
          title={nav.name}
          path={!nav.listMenu?.length ? nav.url : undefined}
          isSubMenu={isSubMenu}
        />
      ),
      ...(nav.listMenu?.length ? { children: getSideNavMenuItem(nav.listMenu, true) } : {}),
    }));
};

/* ================= MAIN COMPONENT ================= */

const MenuContent: React.FC = () => {
  const menuItems = useMemo(() => getSideNavMenuItem(mockMenuData), []);

  return <Menu mode="inline" theme="light" defaultSelectedKeys={['dashboard']} items={menuItems} />;
};

export default MenuContent;
//
