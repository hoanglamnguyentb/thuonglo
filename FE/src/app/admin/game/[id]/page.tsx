'use client';

import AutoBreadcrumb from '@/components/util-compenents/Breadcrumb';
import TrangThaiTaiKhoanConstant from '@/constants/TrangThaiTaiKhoanConstant';
import withAuthorization from '@/libs/authentication';
import taiKhoanService, {
  ITaiKhoanDto,
  ITaiKhoanSearchRequest,
} from '@/services/taiKhoan/taiKhoan.service';
import { setIsLoading } from '@/store/general/GeneralSlice';
import { AppDispatch } from '@/store/store';
import {
  DeleteOutlined,
  EditOutlined,
  ExclamationCircleFilled,
  PlusCircleOutlined,
} from '@ant-design/icons';
import { Button, Card, Input, Modal, Pagination, Select, Space, Table, Tag, message } from 'antd';
import { useParams } from 'next/navigation';
import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import UpsertModalTaiKhoan from '../modals/UpsertModalTaiKhoan';

const { confirm } = Modal;

const QLTaiKhoan: React.FC = () => {
  const params = useParams();
  const game = Array.isArray(params.id) ? params.id[0] : params.id;

  const dispatch = useDispatch<AppDispatch>();
  const loading = useSelector((state: any) => state.general.isLoading);
  const [data, setData] = useState<ITaiKhoanDto[]>([]);
  const [search, setSearch] = useState<ITaiKhoanSearchRequest>({
    gameCode: game,
    pageIndex: 1,
    pageSize: 20,
    searchText: '',
    trangThai: TrangThaiTaiKhoanConstant.DANG_BAN,
  });
  const [totalCount, setTotalCount] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ITaiKhoanDto | null>(null);

  const fetchData = useCallback(async () => {
    dispatch(setIsLoading(true));
    try {
      const res = await taiKhoanService.getList(search);

      if (res.status) {
        setData(res.data.items);
        setTotalCount(res.data.totalCount || 0);
      } else message.error(res.message);
    } catch {
      message.error('Lỗi lấy danh sách tài khoản');
    } finally {
      dispatch(setIsLoading(false));
    }
  }, [search, dispatch]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleCreate = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: ITaiKhoanDto) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleSubmit = async (values: any) => {
    try {
      const res = editingItem
        ? await taiKhoanService.update(editingItem.id, values)
        : await taiKhoanService.create(values);

      if (!res.status) {
        message.error(res.message);
        return false;
      }

      message.success(editingItem ? 'Cập nhật thành công' : 'Tạo thành công');
      setIsModalOpen(false);
      fetchData();
      return true;
    } catch {
      message.error('Lỗi lưu dữ liệu');
      return false;
    }
  };

  const handleDelete = (id: string) => {
    confirm({
      title: 'Xác nhận xóa tài khoản?',
      icon: <ExclamationCircleFilled />,
      content: 'Hành động này không thể hoàn tác',
      okText: 'Xóa',
      okType: 'danger',
      cancelText: 'Hủy',
      onOk: async () => {
        try {
          await taiKhoanService.delete(id);
          message.success('Xóa thành công');
          fetchData();
        } catch {
          message.error('Lỗi xóa');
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
      title: 'Code',
      dataIndex: 'code',
      render: (v: string) => <div className="font-semibold">#{v}</div>,
    },
    {
      title: 'Giá',
      render: (_: any, r: ITaiKhoanDto) => (
        <>
          <div>Gốc: {r.giaGoc.toLocaleString()}đ</div>
          {r.giaKhuyenMai && (
            <div className="text-red-500">KM: {r.giaKhuyenMai.toLocaleString()}đ</div>
          )}
        </>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      render: (v: string) => TrangThaiTaiKhoanConstant.getTag(v),
    },
    {
      title: 'Đã trả info',
      dataIndex: 'daTraThongTin',
      render: (v: boolean) => (v ? <Tag color="green">Đã trả</Tag> : <Tag>Chưa</Tag>),
    },
    {
      title: 'Thao tác',
      width: 160,
      render: (_: any, r: ITaiKhoanDto) => (
        <Space>
          <Button size="small" type="primary" icon={<EditOutlined />} onClick={() => handleEdit(r)}>
            Sửa
          </Button>
          <Button size="small" danger icon={<DeleteOutlined />} onClick={() => handleDelete(r.id)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <AutoBreadcrumb />
      <Card style={{ marginTop: 16 }}>
        <Space
          style={{
            marginBottom: 16,
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <div className="flex gap-1">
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
            />

            <Select
              options={TrangThaiTaiKhoanConstant.getDropdownList()}
              defaultValue={search.trangThai}
              onChange={(value) =>
                setSearch((prev) => ({
                  ...prev,
                  pageIndex: 1,
                  trangThai: value,
                }))
              }
              className="w-[200px]"
              allowClear
            />
          </div>

          <Button type="primary" icon={<PlusCircleOutlined />} onClick={handleCreate}>
            Thêm mới
          </Button>
        </Space>

        <Table
          rowKey="id"
          columns={columns as any}
          dataSource={data}
          loading={loading}
          pagination={false}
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
      </Card>

      <UpsertModalTaiKhoan
        open={isModalOpen}
        data={editingItem}
        onCancel={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        game={game}
      />
    </div>
  );
};

export default withAuthorization(QLTaiKhoan, '');
