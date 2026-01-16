import { Divider, Image } from 'antd';
import Container from './container/Container';
import ContainerFluid from './container/ContainerFluid';
import { facebookFanpage, facebookSupport } from '@/configs/facebook.config';

const AppFooter = () => {
  return (
    <ContainerFluid className="bg-black pt-10 sm:pt-16 text-white z-0">
      {/* Main content */}
      <Container className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-6">
        {/* About */}
        <div>
          <div className="text-xl sm:text-2xl mb-4 sm:mb-6 font-semibold">
            VỀ <span className="text-primary">CHÚNG TÔI</span>
          </div>

          <img src="/img/logo-shopacc.png" className="h-14 sm:h-20 mb-2" alt="logo" />

          <div className="text-sm sm:text-base leading-6 opacity-90">
            <a href="/" className="text-primary underline font-semibold">
              Shopkhiemtran.com
            </a>{' '}
            – Shop mua bán tài khoản <strong>VALORANT</strong> và <strong>Delta Force</strong> uy
            tín, vận hành bởi Admin Khiêm Trần với hơn 5 năm kinh nghiệm. Giao dịch nhanh chóng,
            thông tin rõ ràng và hỗ trợ tận tâm.
          </div>
        </div>

        {/* Contact */}
        <div>
          <div className="text-xl sm:text-2xl mb-4 sm:mb-6 font-semibold">
            THÔNG TIN <span className="text-primary">LIÊN HỆ</span>
          </div>

          <div className="text-sm sm:text-base leading-6">
            Facebook chính:{' '}
            <a
              href={facebookSupport[0].link}
              className="text-primary underline font-semibold"
              target="_blank"
            >
              {facebookSupport[0].name}
            </a>
          </div>
          <div className="text-sm sm:text-base leading-6">
            Facebook phụ 1:{' '}
            <a
              href={facebookSupport[2].link}
              className="text-primary underline font-semibold"
              target="_blank"
            >
              {facebookSupport[2].name}
            </a>
          </div>
          <div className="text-sm sm:text-base leading-6">
            Facebook phụ 2:{' '}
            <a
              href={facebookSupport[1].link}
              className="text-primary underline font-semibold"
              target="_blank"
            >
              {facebookSupport[1].name}
            </a>
          </div>
          <div className="text-sm sm:text-base leading-6">
            Fanpage:{' '}
            <a
              href={facebookFanpage[0].link}
              className="text-primary underline font-semibold"
              target="_blank"
            >
              {facebookFanpage[0].name}
            </a>
          </div>

          <div className="text-sm sm:text-base leading-6">
            Hotline:{' '}
            <a
              href="tel:0325211001"
              className="text-primary underline font-semibold"
              target="_blank"
            >
              0325.211.001
            </a>
          </div>

          <div className="text-sm sm:text-base leading-6">
            Box chat zalo:{' '}
            <a
              href="https://zalo.me/g/okeish207"
              className="text-primary underline font-semibold"
              target="_blank"
            >
              Tham gia ngay
            </a>
          </div>
        </div>

        {/* Social */}
        <div>
          <div className="text-xl sm:text-2xl mb-4 sm:mb-6 font-semibold">
            THEO DÕI <span className="text-primary">CHÚNG TÔI</span>
          </div>

          <div className="flex gap-3">
            <img src="/img/icon-fb.png" className="h-9 sm:h-[43px]" alt="facebook" />
            <img src="/img/icon-yt.png" className="h-9 sm:h-[43px]" alt="youtube" />
            <img src="/img/icon-tt.png" className="h-9 sm:h-[43px]" alt="tiktok" />
          </div>
        </div>
      </Container>

      {/* Divider + copyright */}
      <Container className="mt-8">
        <Divider className="bg-gray-700 my-4" />
        <div className="text-center text-xs sm:text-sm pb-6 opacity-80">
          © Copyright 2025 <span className="text-primary">Khiêm Trần Valorant</span>. All Rights
          Reserved.
        </div>
      </Container>
    </ContainerFluid>
  );
};

export default AppFooter;
