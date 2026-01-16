'use client';

import tinTucService, { ITinTucDto, ITinTucSearchRequest } from '@/services/tinTuc/tinTuc.service';
import { message, Pagination } from 'antd';
import { useParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import CategorySectionHeader from '../components/CategorySectionHeader';
import FAQCard from '../components/cards/FAQCard';
import FAQCardSkeleton from '../components/cards/FAQCardSkeleton';
import Container from '../components/container/Container';
import ContainerFluid from '../components/container/ContainerFluid';

const FAQPage = () => {
  const params = useParams();
  const [faqs, setFaqs] = useState<ITinTucDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  const [search, setSearch] = useState<ITinTucSearchRequest>({
    pageIndex: 1,
    pageSize: 20,
  });

  const fetchData = useCallback(
    async (req: ITinTucSearchRequest = search) => {
      try {
        setLoading(true);
        const res = await tinTucService.getList(req);
        if (res.status) {
          setFaqs(res.data.items);
          setTotalCount(res.data.totalCount || 0);
        } else message.error(res.message);
      } catch {
        message.error('Lỗi lấy danh sách tài khoản');
      } finally {
        setLoading(false);
      }
    },
    [search]
  );

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <ContainerFluid img="/img/BG2.png">
      <Container className="pb-6">
        <CategorySectionHeader
          title="Tin tức"
          icon="/img/logo Valorant.png"
          img="/img/tag-valo.png"
        ></CategorySectionHeader>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-0">
          {loading
            ? Array.from({ length: 20 }).map((_, i) => <FAQCardSkeleton key={i} />)
            : faqs.map((record, index) => <FAQCard key={index} record={record} />)}
        </div>
        <div className="flex justify-center mt-6 page-pagination">
          <Pagination
            current={search.pageIndex}
            pageSize={search.pageSize}
            total={totalCount}
            onChange={(p) => {
              const newSearch = { ...search, pageIndex: p };
              setSearch(newSearch);
              fetchData(newSearch);
            }}
            showSizeChanger={false}
          />
        </div>
      </Container>
    </ContainerFluid>
  );
};

export default FAQPage;
