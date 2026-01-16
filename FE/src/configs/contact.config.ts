export interface ContactButtonConfig {
  id: string;
  title: string;
  href: string;
  icon: string;
  bgColor: string;
}

export const CONTACT_BUTTONS: ContactButtonConfig[] = [
  {
    id: 'facebook',
    title: 'Trợ giúp',
    href: 'https://fb.com/ShopKhiemTran',
    icon: '/img/icon_messenger.png',
    bgColor: '#3280F7',
  },
  {
    id: 'zalo',
    title: 'Box chat Zalo',
    href: 'https://zalo.me/g/okeish207',
    icon: '/img/zalo_ic.png',
    bgColor: '#0068FF',
  },
  {
    id: 'hotline',
    title: 'Hotline: 0325.211.001',
    href: 'tel:0325211001',
    icon: '/img/icon_phone.png',
    bgColor: '#CD0000',
  },
];
