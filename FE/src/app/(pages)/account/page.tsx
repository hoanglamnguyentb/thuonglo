'use client';
import taiKhoanService, {
  ITaiKhoanDto,
  ITaiKhoanSearchRequest,
} from '@/services/taiKhoan/taiKhoan.service';
import { Empty, Image, message, Pagination, Segmented } from 'antd';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import ButtonChonDanhMuc from '../components/buttons/ButtonChonDanhMuc';
import AccountCard from '../components/cards/AccountCard';
import AccountCardSkeleton from '../components/cards/AccountCardSkeleton';
import Container from '../components/container/Container';
import ContainerFluid from '../components/container/ContainerFluid';

const AccountPage = () => {
  const [game, setGame] = useState<string>('');
  const [accounts, setAccounts] = useState<ITaiKhoanDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  const [search, setSearch] = useState<ITaiKhoanSearchRequest>({
    pageIndex: 1,
    pageSize: 20,
  });

  const fetchData = useCallback(
    async (req: ITaiKhoanSearchRequest = search) => {
      try {
        setLoading(true);
        const res = await taiKhoanService.getListPublish(req);
        if (res.status) {
          setAccounts(res.data.items);
          setTotalCount(res.data.totalCount || 0);
        } else {
          message.error(res.message);
        }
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
    <ContainerFluid img="/img/BG5.png">
      <Container className="pb-6">
        <div
          className={`
        relative sm:flex-row
        flex-col sm:flex items-center justify-between h-[100px]
      `}
        >
          <Segmented
            className="segmented-dark"
            value={game}
            onChange={(value: string) => {
              setGame(value);
              setSearch((prev) => ({
                ...prev,
                gameCode: value,
                pageIndex: 1,
              }));
            }}
            options={[
              {
                label: <span className="flex items-center gap-1">Tất cả</span>,
                value: '',
              },
              {
                label: (
                  <span className="flex items-center gap-1">
                    <img src="/img/logo Valorant.png" alt="" className="w-4" />
                    Valorant
                  </span>
                ),
                value: 'VALORANT',
              },
              {
                label: (
                  <span className="flex items-center gap-1">
                    <img src="/img/logo delta force.png" alt="" className="w-4" />
                    Delta Force
                  </span>
                ),
                value: 'DELTA_FORCE',
              },
              {
                label: (
                  <span className="flex items-center gap-1">
                    <img src="/img/logo Valorant.png" alt="" className="w-4" />
                    Valorant Mobile
                  </span>
                ),
                value: 'VALORANT_MOBILE',
              },
            ]}
          />

          <div className="relative z-10 mt-3 sm:mt-2 text-right">
            <ButtonChonDanhMuc
              text="Chọn mức giá"
              onChange={(min, max) => {
                setSearch((prev) => ({
                  ...prev,
                  pageIndex: 1,
                  giaTu: min,
                  giaDen: max,
                }));
              }}
            ></ButtonChonDanhMuc>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mt-0 sm:mt-0">
          {loading ? (
            Array.from({ length: 20 }).map((_, i) => <AccountCardSkeleton key={i} />)
          ) : accounts.length > 0 ? (
            accounts.map((acc, index) => <AccountCard key={index} tk={acc} />)
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-10 text-gray-400">
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={<span className="text-white">Không tìm thấy tài khoản phù hợp</span>}
              />
            </div>
          )}
        </div>
        {!loading && totalCount > search.pageSize && (
          <div className="flex justify-center mt-6 page-pagination">
            <Pagination
              current={search.pageIndex}
              pageSize={search.pageSize}
              total={totalCount}
              onChange={(p) => {
                setSearch((prev) => ({
                  ...prev,
                  pageIndex: p,
                }));
              }}
              showSizeChanger={false}
            />
          </div>
        )}
      </Container>
    </ContainerFluid>
  );
};

export default AccountPage;
