import giaoDichTrungGianService, {
  IGiaoDichTrungGianDto,
  IGiaoDichTrungGianSearchRequest,
} from '@/services/giaoDichTrungGian/giaoDichTrungGian.service';
import { useDispatch, useSelector } from 'react-redux';
import {
  DeleteOutlined,
  EditOutlined,
  PayCircleOutlined,
  SearchOutlined,
  ShoppingCartOutlined,
} from '@ant-design/icons';
import { Button, Input, message, Modal, Pagination, Space, Table, Tag } from 'antd';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import TrangThaiGDTGConstant from '@/constants/TrangThaiGDTGConstant';
import UpdateTrangThaiModal from '../../giaoDichTrungGian/modals/UpdateTrangThaiModal';

const GiaoDichTrungGian = () => {
  const [data, setData] = useState<IGiaoDichTrungGianDto[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<IGiaoDichTrungGianDto | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [search, setSearch] = useState<IGiaoDichTrungGianSearchRequest>({
    pageIndex: 1,
    pageSize: 20,
    searchText: '',
    trangThaiGiaoDich: TrangThaiGDTGConstant.DA_NHAN_TIEN,
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await giaoDichTrungGianService.getList({
        ...search,
        searchText: search.searchText || undefined,
      });

      if (res.status) {
        setData(res.data.items);
        setTotalCount(res.data.totalCount || 0);
      } else {
        message.error('Lỗi lấy danh sách giao dịch');
      }
    } catch {
      message.error('Lỗi lấy danh sách giao dịch');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const handleUpdateTrangThai = async (values: { trangThaiGiaoDich: string; ghiChu?: string }) => {
    if (!editingItem) return;

    try {
      await giaoDichTrungGianService.updateTrangThai(editingItem.id, values);

      message.success('Cập nhật trạng thái thành công');
      setIsModalOpen(false);
      fetchData();
    } catch {
      message.error('Cập nhật thất bại');
    }
  };

  const showHoanThanhConfirm = (record: IGiaoDichTrungGianDto) => {
    Modal.confirm({
      title: 'Xác nhận hoàn thành giao dịch',
      content: (
        <div>
          <p>
            Bạn có chắc chắn muốn <b>hoàn thành</b> giao dịch:
          </p>
          <p className="font-semibold mt-2">#{record.maGiaoDich}</p>
          <p className="text-red-500 mt-2">Sau khi hoàn thành, giao dịch sẽ không thể chỉnh sửa.</p>
        </div>
      ),
      okText: 'Hoàn thành',
      cancelText: 'Huỷ',
      okButtonProps: {
        danger: true,
      },
      centered: true,
      onOk: async () => {
        try {
          setLoading(true);

          await giaoDichTrungGianService.updateTrangThai(record.id, {
            trangThaiGiaoDich: TrangThaiGDTGConstant.HOAN_THANH,
            ghiChu: 'Hoàn thành giao dịch',
          });

          message.success('Đã hoàn thành giao dịch');
          fetchData();
        } catch {
          message.error('Hoàn thành giao dịch thất bại');
        } finally {
          setLoading(false);
        }
      },
    });
  };

  const columns = [
    {
      title: 'STT',
      width: 60,
      render: (_: any, __: any, index: number) =>
        (search.pageIndex - 1) * search.pageSize + index + 1,
    },
    {
      title: 'Mã GD',
      dataIndex: 'maGiaoDich',
      key: 'maGiaoDich',
      render: (_: any, r: IGiaoDichTrungGianDto) => (
        <span className="font-semibold">#{r.maGiaoDich}</span>
      ),
    },
    {
      title: 'Bên mua',
      key: 'benMua',
      render: (_: any, r: IGiaoDichTrungGianDto) => (
        <Space direction="vertical" size={0}>
          <Link href={r.facebookBenMua ?? '/'}>{r.tenBenMua}</Link>
          <span>UID: {r.uidBenMua}</span>
        </Space>
      ),
    },
    {
      title: 'Bên bán',
      key: 'benBan',
      render: (_: any, r: IGiaoDichTrungGianDto) => (
        <Space direction="vertical" size={0}>
          <Link href={r.facebookBenBan ?? '/'}>{r.tenBenBan}</Link>
          <span>UID: {r.uidBenBan}</span>
        </Space>
      ),
    },
    {
      title: 'Số tiền',
      dataIndex: 'soTien',
      key: 'soTien',
      render: (v: number) => <Tag color="blue">{v?.toLocaleString()} đ</Tag>,
    },
    {
      title: 'Phí',
      dataIndex: 'phiTrungGian',
      key: 'phiTrungGian',
      render: (v: number) => <Tag color="orange">{v?.toLocaleString()} đ</Tag>,
    },
    {
      title: 'Tổng',
      dataIndex: 'tongTien',
      key: 'tongTien',
      render: (v: number) => <Tag color="green">{v?.toLocaleString()} đ</Tag>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThaiGiaoDich',
      key: 'trangThaiGiaoDich',
      render: (v: string) => TrangThaiGDTGConstant.getTag(v),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 180,
      render: (_: any, record: IGiaoDichTrungGianDto) => {
        const isHoanThanh = record.trangThaiGiaoDich === TrangThaiGDTGConstant.HOAN_THANH;

        return (
          <Space size="small">
            <Button
              type="primary"
              size="small"
              icon={<ShoppingCartOutlined />}
              disabled={isHoanThanh}
              onClick={() => showHoanThanhConfirm(record)}
            >
              {isHoanThanh ? 'Đã hoàn thành' : 'Hoàn thành'}
            </Button>
          </Space>
        );
      },
    },
  ];

  return (
    <div className="bg-white p-4 rounded mb-6">
      <div className="flex justify-between items-center mb-4">
        <Link href={'/admin/giaoDichTrungGian'} className="font-semibold uppercase">
          <PayCircleOutlined className="mr-2" /> Danh sách giao dịch chuyển tiền
        </Link>
        <Input
          allowClear
          placeholder="Tìm mã giao dịch / tên..."
          prefix={<SearchOutlined />}
          style={{ width: 320 }}
          onChange={(e) => {
            setSearch((prev) => ({
              ...prev,
              searchText: e.target.value,
            }));
          }}
          onPressEnter={() => {
            setSearch((prev) => ({
              ...prev,
              pageIndex: 1,
            }));
          }}
        />
      </div>
      <Table
        columns={columns as any}
        dataSource={data}
        rowKey="id"
        loading={loading}
        pagination={false}
        scroll={{ x: 'max-content' }}
        bordered
      />

      <div className="flex justify-end">
        <Pagination
          style={{ marginTop: 16 }}
          current={search.pageIndex}
          pageSize={search.pageSize}
          total={totalCount}
          onChange={(page) => {
            setSearch((prev) => ({
              ...prev,
              pageIndex: page,
            }));
          }}
          onShowSizeChange={(_, size) => {
            setSearch((prev) => ({
              ...prev,
              pageIndex: 1,
              pageSize: size,
            }));
          }}
        />
      </div>

      <UpdateTrangThaiModal
        open={isModalOpen}
        data={editingItem}
        onCancel={() => setIsModalOpen(false)}
        onSubmit={handleUpdateTrangThai}
      />
    </div>
  );
};

export default GiaoDichTrungGian;
