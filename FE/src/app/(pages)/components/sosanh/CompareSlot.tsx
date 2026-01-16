import { useCompare } from '@/contexts/CompareContext';
import taiKhoanService, {
  ITaiKhoanDto,
  ITaiKhoanSearchRequest,
} from '@/services/taiKhoan/taiKhoan.service';
import { CloseCircleFilled, PlusCircleOutlined } from '@ant-design/icons';
import DefaultButton from '../buttons/DefaultButton';
import { Button, Input, message, Modal, Pagination, Select, Space, Table, Tooltip } from 'antd';
import Link from 'next/link';
import { buildFileUrl } from '@/utils/file';
import { useCallback, useEffect, useState } from 'react';
import TrangThaiTaiKhoanConstant from '@/constants/TrangThaiTaiKhoanConstant';
import GameConstant from '@/constants/GameConstant';
import Image from 'next/image';
import { formatCurrencyVND } from '@/utils/format';
import { DEFAULT_IMAGES } from '@/constants/ImagesConstant';
const DEFAULT_SEARCH: ITaiKhoanSearchRequest = {
  gameCode: '',
  pageIndex: 1,
  pageSize: 10,
  searchText: '',
  trangThai: TrangThaiTaiKhoanConstant.DANG_BAN,
};

interface CompareSlotProps {
  index: number;
  account: ITaiKhoanDto | null;
}

const DEFAULT_IMAGE = '/img/default-valorant-image.jpg';

export const CompareSlot = ({ index, account }: CompareSlotProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [game, setGame] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [data, setData] = useState<ITaiKhoanDto[]>([]);
  const [search, setSearch] = useState<ITaiKhoanSearchRequest>(DEFAULT_SEARCH);
  const { addToCompare, isInCompare, removeFromCompare } = useCompare();

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await taiKhoanService.getListPublish(search);

      if (res.status) {
        setTotalCount(res.data.totalCount || 0);

        setData((prev) => (search.pageIndex === 1 ? res.data.items : [...prev, ...res.data.items]));
      } else {
        message.error(res.message);
      }
    } catch {
      message.error('Lỗi lấy danh sách tài khoản');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    if (isModalOpen) {
      fetchData();
    }
  }, [isModalOpen, fetchData]);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
    resetModalState();
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    resetModalState();
  };

  const resetModalState = () => {
    setSearch(DEFAULT_SEARCH);
    setData([]);
    setTotalCount(0);
    setLoading(false);
  };

  useEffect(() => {
    return () => {
      resetModalState();
    };
  }, []);

  if (!account) {
    return (
      <>
        <div
          onClick={showModal}
          className="flex flex-col items-center justify-center border-2 border-dashed border-white rounded-xl h-[175px] sm:h-[280px] text-white cursor-pointer! hover:bg-white/10 transition"
        >
          <div className="w-9 h-9 flex items-center justify-center rounded-full border border-white mb-3">
            <span className="text-4xl -translate-y-0.5">+</span>
          </div>
          <p className="text-sm opacity-80">Chọn sản phẩm so sánh</p>
        </div>
        <Modal
          title="Chọn account để so sánh"
          closable={{ 'aria-label': 'Custom Close Button' }}
          open={isModalOpen}
          onOk={handleOk}
          onCancel={handleCancel}
          style={{ top: 20 }}
          width={1000}
          className="modal-full"
          footer={null}
        >
          <div className="flex justify-end gap-1 mb-2">
            <Input
              placeholder="Tìm theo code..."
              style={{ width: 240 }}
              value={search.searchText}
              onChange={(e) =>
                setSearch((prev) => ({
                  ...prev,
                  pageIndex: 1,
                  searchText: e.target.value,
                }))
              }
              onPressEnter={() => fetchData()}
              allowClear
            />

            <Select
              options={GameConstant.getDropdownList()}
              defaultValue={''}
              placeholder="Chọn game"
              onChange={(value) => {
                setData([]);
                setSearch((prev) => ({
                  ...prev,
                  pageIndex: 1,
                  gameCode: value,
                }));
              }}
              className="w-[200px]"
              allowClear
            />
          </div>
          <div>
            {data.map((item) => {
              const selected = isInCompare(item.id);

              return (
                <div className="flex gap-2 mb-2 w-full" key={item.id}>
                  <div className="relative h-14 aspect-video sm:aspect-4/3 bg-black rounded-md border border-primary overflow-hidden">
                    <Image
                      src={buildFileUrl(item.thumbnailUrl) || DEFAULT_IMAGES.ACCOUNT}
                      alt={`Account ${item.code}`}
                      fill
                      sizes="
                      (max-width: 640px) 50vw,
                      (max-width: 1024px) 33vw,
                      25vw
                    "
                      className="
                      object-cover
                      transition-transform
                      duration-300
                      ease-out
                      group-hover:scale-105
                    "
                    />
                  </div>
                  <div className="mr-auto">
                    <div className="text-lg">
                      <span>Mã account:</span>
                      <span className="font-semibold"> #{item?.code}</span>
                    </div>
                    <div>
                      Giá: {''}
                      <span className="text-primary font-bold">
                        {formatCurrencyVND(item?.giaKhuyenMai ?? item?.giaGoc)}
                      </span>
                      {item.giaKhuyenMai && (
                        <span className="line-through text-gray-500">
                          {' '}
                          {formatCurrencyVND(item?.giaGoc)}
                        </span>
                      )}
                    </div>
                  </div>
                  <Button
                    type={selected ? 'default' : 'primary'}
                    disabled={selected}
                    onClick={() => {
                      addToCompare(item.id);
                      setIsModalOpen(false);
                    }}
                  >
                    {selected ? 'Đã chọn' : 'Chọn'}
                  </Button>
                </div>
              );
            })}
          </div>

          {/* XEM THÊM */}
          {data.length < totalCount && (
            <div className="flex justify-center mt-6">
              <Button
                variant="outlined"
                color="primary"
                loading={loading}
                onClick={() =>
                  setSearch((prev) => ({
                    ...prev,
                    pageIndex: prev.pageIndex + 1,
                  }))
                }
                className="px-20!"
              >
                Xem thêm
              </Button>
            </div>
          )}
        </Modal>
      </>
    );
  }

  const bgImage = DEFAULT_IMAGE;

  return (
    <div
      className="relative rounded-xl h-[175px] sm:h-[280px] overflow-hidden text-white"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 p-3 flex flex-col h-full gap-2">
        <div className="text-sm text-gray-300">Account #{index}</div>
        <Link
          href={`/chi-tiet-acc/${account.code}`}
          className="font-semibold cursor-pointer hover:underline"
        >
          Account {account.code}
        </Link>
        <div className="hidden sm:block">Rank: {account.rank}</div>
        <div>
          Giá hiện tại:{' '}
          <span className="text-xl text-[#F7FF1D]  font-semibold">
            {account.giaKhuyenMai?.toLocaleString()}đ
          </span>
        </div>

        <div>
          Giá cũ:{' '}
          <span className=" text-white opacity-30 line-through">
            {account.giaGoc?.toLocaleString()}đ
          </span>
        </div>

        <div className="mt-auto text-center">
          <Tooltip title="Xoá khỏi so sánh">
            <Button
              type="text"
              onClick={() => removeFromCompare(account.id)}
              className="mx-auto"
              icon={<CloseCircleFilled className="text-primary! text-2xl!" />}
            />
          </Tooltip>
        </div>
      </div>
    </div>
  );
};
