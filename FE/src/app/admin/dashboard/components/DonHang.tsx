import TrangThaiDonHangConstant from '@/constants/TrangThaiDonHangConstant';
import donHangService, {
  IDonHangDto,
  IDonHangSearchRequest,
} from '@/services/donHang/donHang.service';
import { formatCurrencyVND } from '@/utils/format';
import formatDate from '@/utils/formatDate';
import { SearchOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { Input, message, Modal, Pagination, Table, Tag } from 'antd';
import { TableProps } from 'antd/lib';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { useDebounce } from 'use-debounce';

const DonHang = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [search, setSearch] = useState<IDonHangSearchRequest>({
    pageIndex: 1,
    pageSize: 20,
    searchText: '',
  });
  const [keyword, setKeyword] = useState('');
  const [debouncedKeyword] = useDebounce(keyword, 400);

  useEffect(() => {
    setSearch((prev) => ({
      ...prev,
      pageIndex: 1,
      searchText: debouncedKeyword,
    }));
  }, [debouncedKeyword]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await donHangService.getList({
        ...search,
        searchText: search.searchText || undefined,
        trangThai: TrangThaiDonHangConstant.DA_THANH_TOAN,
      });

      if (res.status) {
        setData(res.data.items);
        setTotalCount(res.data.totalCount || 0);
      } else {
        message.error(res.message || 'Lỗi tải lịch sử giao dịch');
      }
    } catch {
      message.error('Lỗi hệ thống');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleThanhToan = (record: IDonHangDto) => {
    Modal.confirm({
      title: 'Xác nhận hoàn thành',
      content: (
        <>
          Bạn có chắc chắn muốn hoàn thành đơn hàng{' '}
          <div className="font-semibold text-lg">#{record.maDonHang}</div>
        </>
      ),
      okText: 'Hoàn thành',
      cancelText: 'Hủy',
      okButtonProps: { danger: false },
      onOk: async () => {
        try {
          const res = await donHangService.hoanThanh(record.id);
          if (res.status) {
            message.success(res.message);
            fetchData();
          } else {
            message.error(res.message || 'Hoàn thành thất bại');
          }
        } catch (error) {
          console.error(error);
          message.error('Đã có lỗi xảy ra, vui lòng thử lại');
        }
      },
    });
  };

  const columns: TableProps<IDonHangDto>['columns'] = [
    {
      title: 'STT',
      dataIndex: 'id',
      key: 'id',
      width: 0,
      align: 'center',
      render: (_: any, __: any, index: number) =>
        (search.pageIndex - 1) * search.pageSize + index + 1,
    },
    {
      title: (
        <>
          Mã đơn hàng <br /> Ngày tạo
        </>
      ),
      dataIndex: 'maDonHang',
      key: 'maDonHang',
      width: 250,
      render: (_: any, record: any) => (
        <>
          <span className="font-semibold">#{record.maDonHang}</span> <br />
          <small className="block ">{formatDate(record.createdDate)}</small>{' '}
        </>
      ),
    },
    {
      title: 'Số tiền',
      dataIndex: 'tongTien',
      key: 'tongTien',
      render: (value: any) => (
        <span className="text-green-400 font-semibold">{formatCurrencyVND(Math.abs(value))}</span>
      ),
    },
    {
      title: 'Người mua',
      dataIndex: 'nguoiMuaId',
      key: 'nguoiMuaId',
      width: 250,
      render: (_: any, record: IDonHangDto) => {
        return (
          <>
            <div>{record.nguoiMuaTen}</div>
            <div className="font-semibold">#{record.nguoiMuaTaiKhoan}</div>
          </>
        );
      },
    },
    {
      title: (
        <>
          Mã giao dịch <br /> Ngày thanh toán
        </>
      ),
      key: 'payment',
      render: (_: any, r: IDonHangDto) => (
        <>
          <div>Mã GD: {r.maGiaoDich}</div>
          <div>{formatDate(r?.createdDate ?? '')}</div>
        </>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      width: 140,
      render: (status: string) => TrangThaiDonHangConstant.getTag(status),
    },
    {
      title: 'Hành động',
      key: 'action',
      width: 160,
      align: 'center',
      render: (_: any, record: IDonHangDto) => {
        if (record.trangThai !== TrangThaiDonHangConstant.DA_THANH_TOAN) {
          return <Tag color="default">—</Tag>;
        }

        return (
          <Tag color="blue" className="cursor-pointer" onClick={() => handleThanhToan(record)}>
            Hoàn thành
          </Tag>
        );
      },
    },
  ];

  return (
    <div className="bg-white p-4 rounded mb-6">
      <div className="flex justify-between items-center mb-4">
        <Link href={'/admin/donHang'} className="font-semibold uppercase">
          <ShoppingCartOutlined className="mr-2 " /> Danh sách đơn hàng
        </Link>
        <Input
          allowClear
          placeholder="Tìm theo người mua hoặc mã đơn hàng"
          prefix={<SearchOutlined />}
          style={{ width: 320 }}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={false}
        bordered
        scroll={{ x: 1000 }}
      />
      <div className="flex justify-end mt-4">
        <Pagination
          current={search.pageIndex}
          pageSize={search.pageSize}
          total={totalCount}
          onChange={(page) =>
            setSearch((prev) => ({
              ...prev,
              pageIndex: page,
            }))
          }
          onShowSizeChange={(_, size) =>
            setSearch((prev) => ({
              ...prev,
              pageIndex: 1,
              pageSize: size,
            }))
          }
        />
      </div>
    </div>
  );
};

export default DonHang;
