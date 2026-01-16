import '@/app/assets/css/global.css';
import { themeCofig } from '@/configs/theme.config';
import { Providers } from '@/store/providers';
import { ConfigProvider } from 'antd';
import { Saira } from 'next/font/google';
import React from 'react';
import AuthInit from './AuthInit';
import './layout.css';

const saira = Saira({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-saira',
});

export const metadata = {
  title: {
    default: 'Shop Acc VALORANT & DELTA FORCE Uy Tín | ShopKhiemTran',
    template: '%s | ShopKhiemTran',
  },
  description:
    'Shopkhiemtran.com – Shop mua bán tài khoản VALORANT và Delta Force uy tín, giao dịch nhanh, hỗ trợ đầy đủ, seller hơn 5 năm kinh nghiệm.',
  keywords: [
    'mua tài khoản valorant',
    'shop acc valorant uy tín',
    'mua acc delta force',
    'shop tài khoản game',
    'shopkhiemtran',
  ],
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={saira.variable}>
      <link rel="icon" href="/favicon.ico" />
      <body>
        <ConfigProvider theme={themeCofig}>
          <Providers>
            <AuthInit />
            {children}
          </Providers>
        </ConfigProvider>
      </body>
    </html>
  );
}
