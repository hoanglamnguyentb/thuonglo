'use client';

import AutoBreadcrumb from '@/components/util-compenents/Breadcrumb';
import withAuthorization from '@/libs/authentication';
import gameService, { IGameDto } from '@/services/game/game.service';
import { setIsLoading } from '@/store/general/GeneralSlice';
import { AppDispatch } from '@/store/store';
import {
  DeleteOutlined,
  EditOutlined,
  ExclamationCircleFilled,
  PlusCircleOutlined,
} from '@ant-design/icons';
import { Button, Card, Form, Input, Modal, Pagination, Space, Table, Tag, message } from 'antd';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import UpsertModalGame from './modals/UpsertModalGame';
const { confirm } = Modal;

const QLGame: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const loading = useSelector((state: any) => state.general.isLoading);
  const [games, setGames] = useState<IGameDto[]>([]);
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [totalCount, setTotalCount] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGame, setEditingGame] = useState<IGameDto | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');

  const fetchGames = async (pageIdx: number = pageIndex, pageSz: number = pageSize) => {
    dispatch(setIsLoading(true));
    try {
      const res = await gameService.getList({
        pageIndex: pageIdx,
        pageSize: pageSz,
        searchText: searchText || undefined,
      });

      if (res.status) {
        setGames(res.data.items);
        setTotalCount(res.data.totalCount || 0);
      } else {
        message.error('Lỗi lấy danh sách game');
      }
    } catch {
      message.error('Lỗi lấy danh sách game');
    } finally {
      dispatch(setIsLoading(false));
    }
  };

  useEffect(() => {
    fetchGames();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreate = () => {
    setEditingGame(null);
    form.resetFields();
    form.setFieldsValue({
      thuTuHienThi: 0,
      choPhepBan: true,
      isHot: false,
    });
    setIsModalOpen(true);
  };

  const handleEdit = (game: IGameDto) => {
    setEditingGame(game);
    setIsModalOpen(true);
  };

  const handleSubmitGame = async (values: any) => {
    try {
      if (editingGame) {
        const res = await gameService.update(editingGame.id, values);
        if (res.status) {
          message.success('Cập nhật game thành công');
        } else {
          message.error(res.message);
        }
      } else {
        await gameService.create(values);
        message.success('Tạo game thành công');
      }

      setIsModalOpen(false);
      fetchGames();
    } catch {
      message.error('Lỗi lưu dữ liệu');
    }
  };

  const handleDelete = async (id: string) => {
    confirm({
      title: 'Bạn có chắc chắn muốn xóa không?',
      icon: <ExclamationCircleFilled />,
      content: 'Hành động này không thể hoàn tác.',
      okText: 'Xóa',
      okType: 'danger',
      cancelText: 'Hủy',
      onOk: async () => {
        try {
          const res = await gameService.delete(id);
          if (res.status) {
            message.success('Xóa thành công');
            fetchGames();
          } else message.error('Xóa thất bại');
        } catch {
          message.error('Lỗi xóa');
        }
      },
      onCancel() {
        console.log('Cancel');
      },
    });
  };

  const columns = [
    {
      title: 'STT',
      width: 60,
      render: (_: any, __: any, index: number) => (pageIndex - 1) * pageSize + index + 1,
    },
    {
      title: 'Tên',
      dataIndex: 'ten',
      key: 'ten',
      render: (_: any, r: IGameDto) => (
        <Button type="link" onClick={() => router.push(`/admin/game/${r.code}`)}>
          {r.ten}
        </Button>
      ),
    },
    { title: 'Code', dataIndex: 'code', key: 'code' },
    {
      title: 'Thứ tự',
      dataIndex: 'thuTuHienThi',
      key: 'thuTuHienThi',
      width: 90,
    },
    {
      title: 'Thống kê',
      key: 'stats',
      width: 180,
      render: (_: any, r: IGameDto) => (
        <Space size={6} wrap>
          <Tag>Acc: {r.tongSoTaiKhoan ?? 0}</Tag>
          <Tag color="success">Đã bán: {r.soTaiKhoanDaBan ?? 0}</Tag>
        </Space>
      ),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 180,
      render: (_: any, record: IGameDto) => (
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
          <Input
            placeholder="Tìm theo tên / code..."
            style={{ width: 240 }}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onPressEnter={() => {
              setPageIndex(1);
              fetchGames(1, pageSize);
            }}
          />

          <Button type="primary" icon={<PlusCircleOutlined />} onClick={handleCreate}>
            Thêm mới
          </Button>
        </Space>

        <Table
          columns={columns as any}
          dataSource={games}
          rowKey="id"
          loading={loading}
          pagination={false}
          scroll={{ x: 'max-content' }}
          bordered
        />

        <div className="flex justify-end">
          <Pagination
            style={{ marginTop: 16, textAlign: 'right' }}
            current={pageIndex}
            pageSize={pageSize}
            total={totalCount}
            onChange={(page) => {
              setPageIndex(page);
              fetchGames(page, pageSize);
            }}
            onShowSizeChange={(_, size) => {
              setPageSize(size);
              setPageIndex(1);
              fetchGames(1, size);
            }}
          />
        </div>
      </Card>
      <UpsertModalGame
        open={isModalOpen}
        data={editingGame}
        onCancel={() => setIsModalOpen(false)}
        onSubmit={handleSubmitGame}
      />
    </div>
  );
};

export default withAuthorization(QLGame, '');
