'use client';
import LoaiTinTuConstant from '@/constants/LoaiTinTuConstant';
import taiKhoanService, { ITaiKhoanDto } from '@/services/taiKhoan/taiKhoan.service';
import tinTucService, { ITinTucDto } from '@/services/tinTuc/tinTuc.service';
import { Col, Flex, Row } from 'antd';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import CategorySectionHeader from '../components/CategorySectionHeader';
import DanhMucHeader from '../components/DanhMucHeader';
import AccountCard from '../components/cards/AccountCard';
import AccountCardSkeleton from '../components/cards/AccountCardSkeleton';
import FAQCard from '../components/cards/FAQCard';
import FAQCardSkeleton from '../components/cards/FAQCardSkeleton';
import Container from '../components/container/Container';
import ContainerFluid from '../components/container/ContainerFluid';
import SlideWrapper from '../components/slide/SlideWrapper';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { VIDEO_CONFIG } from '@/configs/video.config';

const HomePage = () => {
  const [valorantAccounts, setValorantAccounts] = useState<ITaiKhoanDto[]>([]);
  const [deltaAccounts, setDeltaAccounts] = useState<ITaiKhoanDto[]>([]);
  const [faqs, setFaqs] = useState<ITinTucDto[]>([]);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();

  useEffect(() => {
    const ref = searchParams.get('ref');
    if (ref) {
      localStorage.setItem('referralCode', ref);
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [valoRes, deltaRes, faqRes] = await Promise.all([
          taiKhoanService.getListPublish({
            gameCode: 'VALORANT',
            pageSize: 8,
            pageIndex: 1,
          }),
          taiKhoanService.getListPublish({
            gameCode: 'DELTA_FORCE',
            pageSize: 8,
            pageIndex: 1,
          }),
          tinTucService.getListPublish({
            pageSize: 8,
            pageIndex: 1,
            loaiTinTuc: LoaiTinTuConstant.FAQ,
          }),
        ]);
        setValorantAccounts(valoRes.data.items);
        setDeltaAccounts(deltaRes.data.items);
        setFaqs(faqRes.data.items);
      } catch (error) {
        console.error('Lỗi load account', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <>
      <ContainerFluid img="/img/BG1.png">
        <Container>
          <Row gutter={24} className="items-stretch">
            <Col xs={24} md={24} lg={16}>
              <div
                className="relative w-full h-full border border-primary rounded-lg overflow-hidden"
                style={{ paddingTop: '56.25%' }}
              >
                <iframe
                  className="absolute top-0 left-0 w-full h-full rounded-lg"
                  src={VIDEO_CONFIG.homeIntro.embedUrl}
                  allow="autoplay; encrypted-media"
                  frameBorder="0"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </Col>
            <Col xs={24} md={24} lg={8}>
              <Flex className="flex-col justify-between h-full gap-3 lg:gap-0">
                <div data-aos="fade-left">
                  <DanhMucHeader
                    img={'/img/Danhmuc-header-01.png'}
                    link="/account/valorant"
                  ></DanhMucHeader>
                </div>
                <div data-aos="fade-left" data-aos-delay="200">
                  <DanhMucHeader
                    img={'/img/Danhmuc-header-02.png'}
                    link="/account/delta_force"
                  ></DanhMucHeader>
                </div>
                <div data-aos="fade-left" data-aos-delay="400">
                  <DanhMucHeader
                    img={'/img/Danhmuc-header-03.png'}
                    link="/account/valorant_mobile"
                  ></DanhMucHeader>
                </div>
              </Flex>
            </Col>
          </Row>
        </Container>
      </ContainerFluid>
      <ContainerFluid img="/img/BG4.png">
        <Container>
          <CategorySectionHeader
            title="ACCOUNT VALORANT"
            icon="/img/logo Valorant.png"
            img="/img/tag-valo.png"
            linkComponent={
              <Link
                href={'/account/valorant'}
                className={`relative z-10 hover:underline text-sm text-red-500`}
              >
                Xem tất cả »
              </Link>
            }
          ></CategorySectionHeader>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mt-8 sm:mt-0">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <AccountCardSkeleton key={i} />)
              : valorantAccounts.map((acc, index) => <AccountCard key={index} tk={acc} />)}
          </div>
        </Container>
      </ContainerFluid>
      <ContainerFluid img="/img/BG3.png">
        <Container>
          <CategorySectionHeader
            title="ACCOUNT DELTA FORCE"
            icon="/img/logo delta force.png"
            img="/img/tag-delta.png"
            linkComponent={
              <Link
                href={'/account/delta_force'}
                className={`relative z-10 hover:underline text-sm text-green-500`}
              >
                Xem tất cả »
              </Link>
            }
          ></CategorySectionHeader>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mt-8 sm:mt-0">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <AccountCardSkeleton key={i} />)
              : deltaAccounts.map((acc, index) => <AccountCard key={index} tk={acc} />)}
          </div>
        </Container>
      </ContainerFluid>
      <ContainerFluid img="/img/BG_GRID.png">
        <Container className="pt-8 pb-16">
          <div className="text-center text-4xl text-primary uppercase font-semibold mb-8">
            Câu hỏi thường gặp
          </div>
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <FAQCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <Swiper
              spaceBetween={16}
              slidesPerView={1}
              allowTouchMove={true}
              pagination={{ clickable: true }}
              navigation
              breakpoints={{
                640: {
                  slidesPerView: 2,
                },
                768: {
                  slidesPerView: 3,
                },
                1024: {
                  slidesPerView: 4,
                },
              }}
              className="mt-8"
            >
              {faqs.map((faq, index) => (
                <SwiperSlide key={index}>
                  <FAQCard record={faq} />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </Container>
      </ContainerFluid>
    </>
  );
};

export default HomePage;
