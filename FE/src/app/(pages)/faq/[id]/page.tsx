'use client';
import tinTucService, { ITinTucDto } from '@/services/tinTuc/tinTuc.service';
import { message } from 'antd';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import FAQCard from '../../components/cards/FAQCard';
import FAQCardSkeleton from '../../components/cards/FAQCardSkeleton';
import Container from '../../components/container/Container';
import ContainerFluid from '../../components/container/ContainerFluid';
import H2 from '../../components/typography/H2';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const FAQDetailPage = () => {
  const params = useParams();
  const slug = Array.isArray(params.id) ? params.id[0] : params.id;
  const [faq, setFaq] = useState<ITinTucDto>();
  const [loading, setLoading] = useState(true);
  const [related, setRelated] = useState<ITinTucDto[]>([]);

  const fetchRelated = async (faqId: string) => {
    const res = await tinTucService.getRelated(faqId);
    if (res.status) {
      setRelated(res.data);
    }
  };

  useEffect(() => {
    if (!slug) return;
    const fetchTinTuc = async () => {
      try {
        setLoading(true);
        const res = await tinTucService.getBySlug(slug);

        if (res.status) {
          setFaq(res.data);
          fetchRelated(res.data.id);
        } else {
          message.error(res.message || 'Không tìm thấy tin tức');
        }
      } catch (err) {
        message.error('Lỗi lấy chi tiết tin tức');
      } finally {
        setLoading(false);
      }
    };

    fetchTinTuc();
  }, [slug]);

  return (
    <>
      <ContainerFluid img="/img/BG7.png">
        <Container className="py-4">
          <H2 className="mb-4 uppercase">{faq?.tieuDe}</H2>
          <div className="space-y-15">
            <div className="text-white" dangerouslySetInnerHTML={{ __html: faq?.noiDung ?? '' }} />
          </div>
        </Container>
        {related.length > 0 && (
          <Container className="pt-12 pb-12 sm:pb-36">
            <div className="text-center text-2xl sm:text-4xl text-white uppercase font-semibold mb-9">
              Có thể bạn quan tâm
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
                {related.map((faq, index) => (
                  <SwiperSlide key={index}>
                    <FAQCard record={faq} />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </Container>
        )}
      </ContainerFluid>
    </>
  );
};

export default FAQDetailPage;
