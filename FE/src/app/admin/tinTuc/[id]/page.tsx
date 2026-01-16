'use client';

import AutoBreadcrumb from '@/components/util-compenents/Breadcrumb';
import TrangThaiTinTucConstant from '@/constants/TrangThaiTinTucConstant';
import withAuthorization from '@/libs/authentication';
import tinTucService, { ITinTucDto, ITinTucSearchRequest } from '@/services/tinTuc/tinTuc.service';
import { setIsLoading } from '@/store/general/GeneralSlice';
import { AppDispatch } from '@/store/store';
import {
  DeleteOutlined,
  EditOutlined,
  ExclamationCircleFilled,
  PlusCircleOutlined,
} from '@ant-design/icons';
import { Button, Card, Drawer, Input, Modal, Pagination, Space, Table, message } from 'antd';
import { useParams } from 'next/navigation';
import React, { useCallback, useEffect, useState } from 'react';
import 'react-quill/dist/quill.snow.css';
import { useDispatch, useSelector } from 'react-redux';
import UpsertModal from '../modals/UpsertModal';

const { confirm } = Modal;

const QLTinTuc: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const params = useParams();
  const loaiTinTuc = Array.isArray(params.id) ? params.id[0] : params.id;
  const loading = useSelector((state: any) => state.general.isLoading);
  const [items, setItems] = useState<ITinTucDto[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingItem, setViewingItem] = useState<ITinTucDto | null>(null);
  const [editingItem, setEditingItem] = useState<ITinTucDto | null>(null);
  const [openDetail, setOpenDetail] = useState(false);
  const [search, setSearch] = useState<ITinTucSearchRequest>({
    pageIndex: 1,
    pageSize: 20,
    searchText: '',
    loaiTinTuc: loaiTinTuc,
  });
  const [totalCount, setTotalCount] = useState(0);
  const [searchInput, setSearchInput] = useState('');

  const fetchTinTuc = useCallback(async () => {
    dispatch(setIsLoading(true));
    try {
      const res = await tinTucService.getList({
        ...search,
        searchText: search.searchText || undefined,
      });

      if (res.status) {
        setItems(res.data.items);
        setTotalCount(res.data.totalCount || 0);
      } else {
        message.error('Lỗi lấy danh sách tin tức');
      }
    } catch {
      message.error('Lỗi lấy danh sách tin tức');
    } finally {
      dispatch(setIsLoading(false));
    }
  }, [search, dispatch]);

  useEffect(() => {
    fetchTinTuc();
  }, [fetchTinTuc]);

  const handleCreate = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: ITinTucDto) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleSubmit = async (values: any) => {
    try {
      if (editingItem) {
        const res = await tinTucService.update(editingItem.id, values);
        if (res.status) {
          message.success('Cập nhật tin tức thành công');
        } else {
          message.error(res.message);
        }
      } else {
        await tinTucService.create(values);
        message.success('Tạo tin tức thành công');
      }

      setIsModalOpen(false);
      fetchTinTuc();
    } catch {
      message.error('Lỗi lưu dữ liệu');
    }
  };

  const handleDelete = async (id: string) => {
    confirm({
      title: 'Bạn có chắc chắn muốn xóa?',
      icon: <ExclamationCircleFilled />,
      content: 'Hành động này không thể hoàn tác.',
      okText: 'Xóa',
      okType: 'danger',
      cancelText: 'Hủy',
      onOk: async () => {
        try {
          const res = await tinTucService.delete(id);
          if (res.status) {
            message.success('Xóa thành công');
            fetchTinTuc();
          } else message.error('Xóa thất bại');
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
      title: 'Tiêu đề',
      dataIndex: 'tieuDe',
      key: 'tieuDe',
      render: (_: any, r: ITinTucDto) => (
        <Button
          type="link"
          onClick={() => {
            setViewingItem(r);
            setOpenDetail(true);
          }}
        >
          {r.tieuDe}
        </Button>
      ),
    },
    {
      title: 'Tác giả',
      dataIndex: 'tacGia',
      key: 'tacGia',
      width: 140,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      width: 120,
      render: (v: string) => TrangThaiTinTucConstant.getTag(v),
    },
    {
      title: 'Ngày xuất bản',
      dataIndex: 'thoiGianXuatBan',
      key: 'thoiGianXuatBan',
      width: 160,
      render: (v: string) => (v ? new Date(v).toLocaleDateString('vi-VN') : ''),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 180,
      render: (_: any, record: ITinTucDto) => (
        <Space size="small">
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Sửa
          </Button>
          <Button
            danger
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  const onClose = () => {
    setOpenDetail(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch((prev) => ({
        ...prev,
        searchText: searchInput,
        pageIndex: 1,
      }));
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput]);

  return (
    <>
      <AutoBreadcrumb />
      <Card style={{ marginTop: 16 }}>
        <Space
          style={{
            marginBottom: 16,
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <Input
            placeholder="Tìm theo tiêu đề / slug..."
            style={{ width: 260 }}
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />

          <Button type="primary" icon={<PlusCircleOutlined />} onClick={handleCreate}>
            Thêm mới
          </Button>
        </Space>

        <Table
          columns={columns as any}
          dataSource={items}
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
      </Card>

      <UpsertModal
        open={isModalOpen}
        data={editingItem}
        onCancel={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        loaiTinTuc={loaiTinTuc as 'NEWS' | 'FAQ'}
      />
      <Drawer
        title={viewingItem?.tieuDe}
        closable={{ 'aria-label': 'Close Button' }}
        onClose={onClose}
        open={openDetail}
        width={1000}
      >
        <div
          className="ql-editor"
          dangerouslySetInnerHTML={{ __html: viewingItem?.noiDung || '' }}
        />
      </Drawer>
    </>
  );
};

export default withAuthorization(QLTinTuc, '');
