'use client';

import GameConstant from '@/constants/GameConstant';
import taiKhoanService, {
  ITaiKhoanDto,
  ITaiKhoanSearchRequest,
} from '@/services/taiKhoan/taiKhoan.service';
import { message, Pagination } from 'antd';
import { useParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import ButtonChonDanhMuc from '../../components/buttons/ButtonChonDanhMuc';
import AccountCard from '../../components/cards/AccountCard';
import AccountCardSkeleton from '../../components/cards/AccountCardSkeleton';
import CategorySectionHeader from '../../components/CategorySectionHeader';
import Container from '../../components/container/Container';
import ContainerFluid from '../../components/container/ContainerFluid';

const AccountPage = () => {
  const params = useParams();
  const gameCode = Array.isArray(params.id) ? params.id[0] : params.id;
  const [accounts, setAccounts] = useState<ITaiKhoanDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const isValorant = gameCode?.toLowerCase().includes('valorant');

  const [search, setSearch] = useState<ITaiKhoanSearchRequest>({
    pageIndex: 1,
    pageSize: 20,
    gameCode: gameCode.toUpperCase(),
  });

  const fetchData = useCallback(async (req: ITaiKhoanSearchRequest) => {
    setLoading(true);
    try {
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
  }, []);

  useEffect(() => {
    if (!gameCode) return;

    setSearch((prev) => ({
      ...prev,
      pageIndex: 1,
      gameCode: gameCode.toUpperCase(),
    }));
  }, [gameCode]);

  useEffect(() => {
    if (!search.gameCode) return;
    fetchData(search);
  }, [search, fetchData]);

  return (
    <ContainerFluid img={isValorant ? '/img/BG5.png' : '/img/BG6.png'}>
      <Container className="pb-6">
        <CategorySectionHeader
          title={GameConstant.getDisplayName(gameCode.toUpperCase())}
          icon={GameConstant.getIcon(gameCode.toUpperCase())}
          img={GameConstant.getImage(gameCode.toUpperCase())}
          linkComponent={
            <ButtonChonDanhMuc
              text="Chọn mức giá"
              onChange={(min, max) => {
                const newSearch = {
                  ...search,
                  pageIndex: 1,
                  giaTu: min,
                  giaDen: max,
                };
                setSearch(newSearch);
                fetchData(newSearch);
              }}
            ></ButtonChonDanhMuc>
          }
        ></CategorySectionHeader>
        <div className="mt-12 sm:mt-0">
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {Array.from({ length: 20 }).map((_, i) => (
                <AccountCardSkeleton key={i} />
              ))}
            </div>
          ) : accounts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {accounts.map((acc, index) => (
                <AccountCard key={index} tk={acc} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-gray-400">
              <p className="text-lg font-semibold">Không có tài khoản nào phù hợp</p>
              <p className="mt-2 text-sm">Vui lòng thử lại với mức giá hoặc danh mục khác</p>
            </div>
          )}
        </div>
        {!loading && totalCount > 0 && accounts.length > 0 && (
          <div className="flex justify-center mt-6 page-pagination">
            <Pagination
              current={search.pageIndex}
              pageSize={search.pageSize}
              total={totalCount}
              onChange={(p) => {
                setSearch({ ...search, pageIndex: p });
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
