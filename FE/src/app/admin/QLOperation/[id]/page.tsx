'use client';

import Flex from '@/components/shared-components/Flex';
import AutoBreadcrumb from '@/components/util-compenents/Breadcrumb';
import withAuthorization from '@/libs/authentication';
import moduleService from '@/services/module/module.service';
import operationService, {
  IOperationDto,
  IOperationSearchRequest,
} from '@/services/operation/operation.service';
import { setIsLoading } from '@/store/general/GeneralSlice';
import { AppDispatch } from '@/store/store';
import { DropdownOption } from '@/types/general';
import { fetchDropdown } from '@/utils/fetchDropdown';
import { DeleteOutlined, EditOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Button, Card, Modal, Pagination, Space, Table, Tag } from 'antd';
import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import UpsertModal from '../modals/UpsertModal';

const { confirm } = Modal;

const QLOperation: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const loading = useSelector((state: any) => state.general.isLoading);
  const moduleId = sessionStorage.getItem('moduleId') ?? '';

  const [items, setItems] = useState<IOperationDto[]>([]);
  const [search, setSearch] = useState<IOperationSearchRequest>({
    moduleId: moduleId,
    pageIndex: 1,
    pageSize: 20,
  });

  const [totalCount, setTotalCount] = useState(0);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<IOperationDto | null>(null);
  const [dropModules, setDropModules] = useState<DropdownOption[]>([]);

  const fetchList = useCallback(async () => {
    dispatch(setIsLoading(true));
    try {
      const res = await operationService.getData({
        ...search,
        moduleId,
      });

      if (res?.data) {
        setItems(res.data.items);
        setTotalCount(res.data.totalCount || 0);
      }
    } finally {
      dispatch(setIsLoading(false));
    }
  }, [dispatch, moduleId, search]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  useEffect(() => {
    if (dropModules.length === 0) {
      fetchDropdown([], () => moduleService.getDropModule(''), setDropModules);
    }
  }, [dropModules]);

  const handleCreate = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: IOperationDto) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    confirm({
      title: 'Xác nhận xóa',
      content: 'Hành động này không thể hoàn tác',
      okType: 'danger',
      onOk: async () => {
        const res = await operationService.delete(id);
        if (res.status) {
          toast.success('Xóa thành công');
          fetchList();
        } else {
          toast.error('Xóa thất bại');
        }
      },
    });
  };

  const columns = [
    {
      title: 'STT',
      render: (_: any, __: any, index: number) =>
        (search.pageIndex - 1) * search.pageSize + index + 1,
    },
    {
      title: 'Mã thao tác',
      dataIndex: 'code',
    },
    {
      title: 'Tên thao tác',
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
      render: (v: boolean) => (v ? <Tag color="green">Hiển thị</Tag> : <Tag>Ẩn</Tag>),
    },
    {
      title: 'Thao tác',
      render: (_: any, r: IOperationDto) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => handleEdit(r)}>
            Sửa
          </Button>
          <Button danger size="small" icon={<DeleteOutlined />} onClick={() => handleDelete(r.id!)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Flex
        alignItems="center"
        justifyContent="space-between"
        className="mb-2 flex-wrap justify-content-end"
      >
        <AutoBreadcrumb />
        <div className="w-full flex">
          <Space className="ms-auto">
            <Button
              type="primary"
              icon={<PlusCircleOutlined />}
              size="small"
              onClick={handleCreate}
            >
              Thêm mới
            </Button>
          </Space>
        </div>
      </Flex>
      <Card>
        <Table
          columns={columns}
          dataSource={items}
          rowKey="id"
          loading={loading}
          pagination={false}
          bordered
        />

        <div className="mt-2 flex justify-end">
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
      </Card>

      <UpsertModal
        open={isModalOpen}
        data={editingItem}
        moduleId={moduleId}
        dropModules={dropModules}
        onCancel={() => setIsModalOpen(false)}
        onSuccess={fetchList}
      />
    </>
  );
};

export default withAuthorization(QLOperation, '');
