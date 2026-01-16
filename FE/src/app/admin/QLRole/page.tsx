'use client';

import Flex from '@/components/shared-components/Flex';
import AutoBreadcrumb from '@/components/util-compenents/Breadcrumb';
import withAuthorization from '@/libs/authentication';
import roleService, { IRoleDto, IRoleSearchRequest } from '@/services/role/role.service';
import { setIsLoading } from '@/store/general/GeneralSlice';
import { AppDispatch } from '@/store/store';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  DeleteOutlined,
  DownOutlined,
  EditOutlined,
  EyeOutlined,
  PlusCircleOutlined,
  SearchOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { Button, Card, Dropdown, MenuProps, Pagination, Popconfirm, Space, Table, Tag } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import UpsertModal from './modals/UpsertModal';
import classes from './page.module.css';
import Search from './search';

const QLRole: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const loading = useSelector((state: any) => state.general.isLoading);

  const [items, setItems] = useState<IRoleDto[]>([]);
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [totalCount, setTotalCount] = useState(0);

  const [searchValues, setSearchValues] = useState<IRoleSearchRequest | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<IRoleDto | null>(null);
  const [openPopconfirmId, setOpenPopconfirmId] = useState<string | null>(null);
  const [isPanelVisible, setIsPanelVisible] = useState(false);
  const [isEditRoleOperation, setIsEditRoleOperation] = useState(false);
  const [currentDetailRole, setCurrentDetailRole] = useState<IRoleDto>();

  const fetchList = useCallback(
    async (search?: IRoleSearchRequest) => {
      dispatch(setIsLoading(true));
      try {
        const res = await roleService.getData({
          pageIndex,
          pageSize,
          ...(search || searchValues || {}),
        });

        if (res?.data) {
          setItems(res.data.items);
          setTotalCount(res.data.totalCount || 0);
        }
      } finally {
        dispatch(setIsLoading(false));
      }
    },
    [dispatch, pageIndex, pageSize, searchValues]
  );

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const handleCreate = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: IRoleDto) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await roleService.delete(id);
      if (res.status) {
        toast.success('Xóa nhóm quyền thành công');
        fetchList();
      } else toast.error('Xóa thất bại');
    } catch {
      toast.error('Có lỗi xảy ra');
    }
  };

  const handleSwitchActiveRole = async (id: string) => {
    try {
      const res = await roleService.switchActiveRole(id);
      if (res.status) {
        toast.success(
          res.data?.isActive ? 'Mở khóa nhóm quyền thành công' : 'Khóa nhóm quyền thành công'
        );
        fetchList();
      }
    } catch {
      toast.error('Có lỗi xảy ra');
    }
  };

  const columns = [
    {
      title: 'STT',
      render: (_: any, __: any, index: number) => (pageIndex - 1) * pageSize + index + 1,
    },
    {
      title: 'Mã nhóm quyền',
      dataIndex: 'code',
    },
    {
      title: 'Tên nhóm quyền',
      dataIndex: 'name',
    },
    {
      title: 'Hiệu lực',
      render: (_: any, r: IRoleDto) =>
        r.isActive ? (
          <Tag color="green">
            <CheckCircleOutlined />
          </Tag>
        ) : (
          <Tag color="red">
            <CloseCircleOutlined />
          </Tag>
        ),
    },
    {
      title: 'Thao tác',
      render: (_: any, r: IRoleDto) => {
        const items: MenuProps['items'] = [
          {
            key: 'switchActive',
            label: r.isActive ? 'Khóa nhóm quyền' : 'Mở khóa nhóm quyền',
            icon: <SettingOutlined />,
            onClick: () => handleSwitchActiveRole(r.id),
          },
          {
            key: 'detail',
            label: 'Thiết lập',
            icon: <EyeOutlined />,
            onClick: () => {
              setCurrentDetailRole(r);
              setIsEditRoleOperation(true);
            },
          },
          {
            key: 'edit',
            label: 'Chỉnh sửa',
            icon: <EditOutlined />,
            onClick: () => handleEdit(r),
          },
          {
            key: 'delete',
            danger: true,
            label: 'Xóa',
            icon: <DeleteOutlined />,
            onClick: () => setOpenPopconfirmId(r.id),
          },
        ];

        return (
          <>
            <Dropdown menu={{ items }}>
              <Button size="small">
                <Space>
                  Thao tác <DownOutlined />
                </Space>
              </Button>
            </Dropdown>

            <Popconfirm
              open={openPopconfirmId === r.id}
              title="Xác nhận xóa?"
              onConfirm={() => {
                handleDelete(r.id);
                setOpenPopconfirmId(null);
              }}
              onCancel={() => setOpenPopconfirmId(null)}
            />
          </>
        );
      },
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
              icon={<SearchOutlined />}
              className={classes.mgright5}
              onClick={() => setIsPanelVisible(!isPanelVisible)}
            >
              Tìm kiếm
            </Button>
            <Button type="primary" icon={<PlusCircleOutlined />} onClick={handleCreate}>
              Thêm mới
            </Button>
          </Space>
        </div>
      </Flex>

      {isPanelVisible && <Search onFinish={setSearchValues} />}

      {/* <EditRoleOperation
        roleId={currentDetailRole?.id ?? ''}
        isOpen={isEditRoleOperation}
        onClose={() => setIsEditRoleOperation(false)}
      /> */}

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
            current={pageIndex}
            pageSize={pageSize}
            total={totalCount}
            onChange={(p) => setPageIndex(p)}
            onShowSizeChange={(_, s) => {
              setPageSize(s);
              setPageIndex(1);
            }}
          />
        </div>
      </Card>

      <UpsertModal
        open={isModalOpen}
        data={editingItem}
        onCancel={() => setIsModalOpen(false)}
        onSuccess={fetchList}
      />
    </>
  );
};

export default withAuthorization(QLRole, '');
