'use client';

import AutoBreadcrumb from '@/components/util-compenents/Breadcrumb';
import withAuthorization from '@/libs/authentication';
import moduleService, {
  IModuleDto,
  IModuleSearchRequest,
  IUpsertModuleRequest,
} from '@/services/module/module.service';
import { setIsLoading } from '@/store/general/GeneralSlice';
import { AppDispatch } from '@/store/store';
import {
  DeleteOutlined,
  EditOutlined,
  ExclamationCircleFilled,
  PlusCircleOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { Button, Card, Input, Modal, Pagination, Space, Table, Tag, message } from 'antd';
import { useRouter } from 'next/navigation';
import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import QLModuleDetail from './detail';
import UpsertModal from './modals/UpsertModal';

const { confirm } = Modal;

const QLModule: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const loading = useSelector((state: any) => state.general.isLoading);

  const [items, setItems] = useState<IModuleDto[]>([]);
  const [search, setSearch] = useState<IModuleSearchRequest>({
    pageIndex: 1,
    pageSize: 20,
    searchText: '',
  });

  const [totalCount, setTotalCount] = useState(0);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<IModuleDto | null>(null);

  const [detailItem, setDetailItem] = useState<IModuleDto | null>(null);
  const [isOpenDetail, setIsOpenDetail] = useState(false);

  const fetchModules = useCallback(async () => {
    dispatch(setIsLoading(true));
    try {
      const res = await moduleService.getData({
        ...search,
        searchText: search.searchText || undefined,
      });

      if (res?.data) {
        setItems(res.data.items);
        setTotalCount(res.data.totalCount || 0);
      } else {
        message.error('Lỗi lấy danh sách chức năng');
      }
    } catch {
      message.error('Lỗi lấy danh sách chức năng');
    } finally {
      dispatch(setIsLoading(false));
    }
  }, [search, dispatch]);

  useEffect(() => {
    fetchModules();
  }, [fetchModules]);

  const handleCreate = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: IModuleDto) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    confirm({
      title: 'Xác nhận xóa',
      icon: <ExclamationCircleFilled />,
      content: 'Bạn có chắc chắn muốn xóa chức năng này?',
      okText: 'Xóa',
      okType: 'danger',
      cancelText: 'Hủy',
      onOk: async () => {
        try {
          const res = await moduleService.delete(id);
          if (res.status) {
            message.success('Xóa thành công');
            fetchModules();
          } else {
            message.error('Xóa thất bại');
          }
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
      title: 'Mã chức năng',
      dataIndex: 'code',
    },
    {
      title: 'Tên chức năng',
      dataIndex: 'name',
    },
    {
      title: 'Thứ tự',
      dataIndex: 'order',
      width: 100,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'isShow',
      width: 120,
      render: (v: boolean) =>
        v ? <Tag color="success">Hiển thị</Tag> : <Tag color="error">Ẩn</Tag>,
    },
    {
      title: 'Phạm vi',
      dataIndex: 'allowFilterScope',
      width: 120,
      render: (v: boolean) => (v ? <Tag color="success">Có</Tag> : <Tag color="error">Không</Tag>),
    },
    {
      title: 'Thao tác',
      width: 220,
      render: (_: any, record: IModuleDto) => (
        <Space>
          <Button
            size="small"
            icon={<SettingOutlined />}
            onClick={() => {
              router.push(`/admin/QLOperation/${record.id}`);
            }}
          >
            Chức năng
          </Button>

          <Button
            size="small"
            type="primary"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Sửa
          </Button>

          <Button
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id!)}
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
            placeholder="Tìm theo mã / tên chức năng..."
            style={{ width: 260 }}
            value={search.searchText}
            onChange={(e) =>
              setSearch((prev) => ({
                ...prev,
                keyword: e.target.value,
                pageIndex: 1,
              }))
            }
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
        onSubmit={async (values: IUpsertModuleRequest) => {
          if (editingItem) {
            await moduleService.update(editingItem.id!, values);
            message.success('Cập nhật chức năng thành công');
          } else {
            await moduleService.create(values);
            message.success('Tạo chức năng thành công');
          }

          setIsModalOpen(false);
          fetchModules();
        }}
      />

      <QLModuleDetail
        module={detailItem}
        isOpen={isOpenDetail}
        onClose={() => setIsOpenDetail(false)}
      />
    </div>
  );
};

export default withAuthorization(QLModule, 'QLModule');
