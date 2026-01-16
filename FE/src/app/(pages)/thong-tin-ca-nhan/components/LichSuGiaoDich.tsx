import LoaiGiaoDichConstant from '@/constants/LoaiGiaoDichConstant';
import TrangThaiDonHangConstant from '@/constants/TrangThaiDonHangConstant';
import donHangService, {
  IDonHangChiTietDto,
  IDonHangDto,
  IDonHangSearchRequest,
} from '@/services/donHang/donHang.service';
import formatDate from '@/utils/formatDate';
import { Divider, message, Pagination, Table, Tag } from 'antd';
import { TableProps } from 'antd/lib';
import React, { useEffect, useState } from 'react';
import PaymentModal from '../../components/modals/PaymentModal';
import { formatCurrencyVND } from '@/utils/format';

const LichSuGiaoDich = () => {
  const [data, setData] = useState<any[]>([]);
  const [search, setSearch] = useState<IDonHangSearchRequest>({
    pageIndex: 1,
    pageSize: 5,
  });
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [openPayment, setOpenPayment] = useState(false);
  const [selectedDonHang, setSelectedDonHang] = useState<IDonHangDto | null>(null);
  const [expandedRowKeys, setExpandedRowKeys] = useState<React.Key[]>([]);
  const toggleExpand = (record: IDonHangDto) => {
    setExpandedRowKeys((prev) =>
      prev.includes(record.id) ? prev.filter((key) => key !== record.id) : [...prev, record.id]
    );
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await donHangService.getByUser(search);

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
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const handleThanhToan = (record: IDonHangDto) => {
    setSelectedDonHang(record);
    setOpenPayment(true);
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
      width: 90,
      render: (_: any, record: any) => (
        <>
          <div
            className="font-semibold cursor-pointer text-blue-500"
            onClick={() => toggleExpand(record)}
          >
            #{record.maDonHang}
          </div>
          <small className="block ">{formatDate(record.createdDate)}</small>{' '}
        </>
      ),
    },
    {
      title: 'Loại giao dịch',
      dataIndex: 'loaiGiaoDich',
      key: 'loaiGiaoDich',
      render: (_: any, record: any) => LoaiGiaoDichConstant.getDisplayName(record.loaiGiaoDich),
    },
    {
      title: 'Số tiền',
      dataIndex: 'tongTien',
      key: 'tongTien',
      render: (value: any) => (
        <span className={value > 0 ? 'text-green-400 font-semibold' : 'text-red-400 font-semibold'}>
          {value > 0 ? '+' : ''}
          {formatCurrencyVND(value)}
        </span>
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
        if (record.trangThai !== TrangThaiDonHangConstant.CHO_THANH_TOAN) {
          return <Tag color="default">—</Tag>;
        }

        return (
          <Tag color="blue" className="cursor-pointer" onClick={() => handleThanhToan(record)}>
            Thanh toán
          </Tag>
        );
      },
    },
  ];

  return (
    <div className="py-4 text-white">
      <div className="text-2xl uppercase mb-2">Lịch sử giao dịch</div>
      <Divider className="bg-white opacity-30" />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={false}
        bordered
        scroll={{ x: 'max-content' }}
        expandable={{
          expandedRowKeys,
          showExpandColumn: false,
          onExpandedRowsChange: (keys) => setExpandedRowKeys([...keys]),
          expandedRowRender: (record: IDonHangDto) => (
            <div className="pl-4">
              {record.chiTiets && record.chiTiets.length > 0 ? (
                record.chiTiets.map((item: IDonHangChiTietDto) => (
                  <p key={item.id} style={{ margin: 0 }}>
                    <a href={`/chi-tiet-acc/${item.taiKhoanCode}`} target="_blank" rel="noreferrer">
                      #{item.taiKhoanCode}
                    </a>{' '}
                    - {formatCurrencyVND(item.gia)}
                  </p>
                ))
              ) : (
                <div className="text-center">
                  <i>Không có chi tiết</i>
                </div>
              )}
            </div>
          ),
        }}
      />
      <div className="flex justify-end mt-4">
        <Pagination
          current={search.pageIndex}
          pageSize={search.pageSize}
          total={totalCount}
          onChange={(page) => {
            setSearch({ ...search, pageIndex: page });
            fetchData();
          }}
          onShowSizeChange={(_, size) => {
            setSearch({ ...search, pageSize: size, pageIndex: 1 });
            fetchData();
          }}
        />
      </div>

      <PaymentModal
        open={openPayment}
        onClose={() => {
          setSelectedDonHang(null);
          setOpenPayment(false);
          fetchData();
        }}
        data={selectedDonHang ?? undefined}
      />
    </div>
  );
};

export default LichSuGiaoDich;
