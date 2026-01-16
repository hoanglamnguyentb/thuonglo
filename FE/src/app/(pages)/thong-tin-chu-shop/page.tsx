/* eslint-disable @next/next/no-img-element */
import { FacebookFilled } from '@ant-design/icons';
import BankAccountCard from '../components/cards/BankAccountCard';
import FacebookSupportCard from '../components/cards/FacebookSupportCard';
import FeatureCard from '../components/cards/FeatureCard';
import Container from '../components/container/Container';
import ContainerFluid from '../components/container/ContainerFluid';
import CustomCard from '../components/CustomCard';
import H2 from '../components/typography/H2';

import { bankAccounts } from '@/configs/bank.config';
import { facebookFanpage, facebookSupport } from '@/configs/facebook.config';
import { features } from '@/configs/features.config';
interface FeatureItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}

interface BankAccount {
  id: number;
  bankName: string;
  accountNumber: string;
  accountName: string;
  qrImage: string;
}

const ThongTinChuShopPage = () => {
  return (
    <>
      <ContainerFluid img="/img/BG5.png">
        <Container className="py-4">
          <div className="flex gap-2 mb-8">
            <img
              src="/img/admin icon.png"
              className="h-[50px] sm:h-[68px]"
              alt="ADMIN KHIÊM TRẦN"
            />
            <div>
              <H2 className="text-left">ADMIN KHIÊM TRẦN</H2>
              <div className="text-white text-base sm:text-lg">
                Các thông tin công khai của chúng tôi sẽ hiển thị ở đây
              </div>
            </div>
          </div>
          <CustomCard title="FACEBOOK HỖ TRỢ GIAO DỊCH" icon={<FacebookFilled />}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-6 p-4 sm:p-6">
              {facebookSupport.map((item, index) => (
                <FacebookSupportCard key={index} record={item} />
              ))}
            </div>
          </CustomCard>

          <CustomCard title="FANPAGE HỖ TRỢ GIAO DỊCH" icon={<FacebookFilled />} className="mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-6 p-4 sm:p-6">
              {facebookFanpage.map((item, index) => (
                <FacebookSupportCard key={index} record={item} />
              ))}
            </div>
          </CustomCard>
        </Container>

        <Container className="py-14">
          <H2 className="mb-16">KẾT NỐI VỚI CHÚNG TÔI</H2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((item) => (
              <FeatureCard key={item.id} record={item} />
            ))}
          </div>
        </Container>

        <Container className="py-14">
          <H2 className="mb-16">DANH SÁCH TÀI KHOẢN NGÂN HÀNG</H2>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {bankAccounts.map((item, index) => (
              <BankAccountCard key={index} account={item} />
            ))}
          </div>
        </Container>
      </ContainerFluid>
    </>
  );
};

export default ThongTinChuShopPage;
