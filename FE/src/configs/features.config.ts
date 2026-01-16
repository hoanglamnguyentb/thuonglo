export interface FeatureItem {
  id: number;
  title: string;
  description: string;
  icon: string;
  link: string;
  external?: boolean;
}

export const features: FeatureItem[] = [
  {
    id: 1,
    title: 'Nhóm Facebook',
    description: 'Tham gia cộng đồng mua acc VALORANT và DELTA FORCE để giao lưu và mua bán',
    icon: '/img/fb-icon.png',
    link: 'https://www.facebook.com/ShopKhiemTran',
    external: true,
  },
  {
    id: 2,
    title: 'Check GDTG',
    description: 'Kiểm tra thông tin GDTG một cách nhanh chóng',
    icon: '/img/securi-icon.png',
    link: '/midman',
    external: false,
  },
  {
    id: 3,
    title: 'Link Check Legit',
    description: 'Kiểm tra độ legit của chủ shop trước khi giao dịch',
    icon: '/img/tick-icon.png',
    link: 'https://www.facebook.com/ShopKhiemTran',
    external: true,
  },
  {
    id: 4,
    title: 'Nhóm Zalo',
    description: 'Theo dõi acc mới, deal tốt và thông báo quan trọng từ shop',
    icon: '/img/zalo-icon.png',
    link: 'https://zalo.me/g/okeish207',
    external: true,
  },
];
