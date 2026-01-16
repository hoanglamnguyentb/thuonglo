'use client';

import AutoBreadcrumb from '@/components/util-compenents/Breadcrumb';
import withAuthorization from '@/libs/authentication';
import userService, { IAppUserDto, IAppUserSearchRequest } from '@/services/user/user.service';
import { setIsLoading } from '@/store/general/GeneralSlice';
import { AppDispatch } from '@/store/store';
import {
  DeleteOutlined,
  EditOutlined,
  ExclamationCircleFilled,
  LockOutlined,
  PlusCircleOutlined,
  TeamOutlined,
  UnlockOutlined,
} from '@ant-design/icons';
import { Button, Card, Input, Modal, Pagination, Space, Table, Tag, message } from 'antd';
import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import EditUserRoleModal from './modals/EditUserRoleModal';
import UpsertModal from './modals/UpsertModal';

const { confirm } = Modal;

const QLNguoiDung: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const loading = useSelector((state: any) => state.general.isLoading);
  const [items, setItems] = useState<IAppUserDto[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<IAppUserDto | null>(null);
  const [isOpenEditUserRole, setIsOpenEditUserRole] = useState(false);
  const [currentDetailUser, setCurrentDetailUser] = useState<IAppUserDto | null>(null);

  const [search, setSearch] = useState<IAppUserSearchRequest>({
    pageIndex: 1,
    pageSize: 20,
    searchText: '',
  });

  const handleEditUserRole = async (user: IAppUserDto) => {
    setCurrentDetailUser(user);
    setIsOpenEditUserRole(true);
  };

  const fetchUsers = useCallback(async () => {
    dispatch(setIsLoading(true));
    try {
      const res = await userService.getData({
        ...search,
        searchText: search.searchText || undefined,
      });

      if (res?.data) {
        setItems(res.data.items);
        setTotalCount(res.data.totalCount || 0);
      } else {
        message.error('Lỗi lấy danh sách người dùng');
      }
    } catch {
      message.error('Lỗi lấy danh sách người dùng');
    } finally {
      dispatch(setIsLoading(false));
    }
  }, [search, dispatch]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleCreate = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: IAppUserDto) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleSubmit = async (values: any) => {
    try {
      if (editingItem) {
        const res = await userService.update(editingItem.id!, values);
        res.status ? message.success('Cập nhật người dùng thành công') : message.error(res.message);
      } else {
        const res = await userService.create(values);
        res.status ? message.success('Tạo người dùng thành công') : message.error(res.message);
      }

      setIsModalOpen(false);
      fetchUsers();
    } catch {
      message.error('Lỗi lưu dữ liệu');
    }
  };

  const handleDelete = (id: string) => {
    confirm({
      title: 'Xác nhận xóa',
      icon: <ExclamationCircleFilled />,
      content: 'Hành động này không thể hoàn tác',
      okText: 'Xóa',
      okType: 'danger',
      cancelText: 'Hủy',
      onOk: async () => {
        try {
          const res = await userService.delete(id);
          if (res.status) {
            message.success('Xóa thành công');
            fetchUsers();
          } else message.error('Xóa thất bại');
        } catch {
          message.error('Lỗi xóa');
        }
      },
    });
  };

  const handleToggleLock = (record: IAppUserDto) => {
    confirm({
      title: record.lockoutEnabled ? 'Mở khóa tài khoản' : 'Khóa tài khoản',
      icon: <ExclamationCircleFilled />,
      content: record.lockoutEnabled
        ? 'Bạn có chắc muốn mở khóa tài khoản này?'
        : 'Bạn có chắc muốn khóa tài khoản này?',
      okText: 'Xác nhận',
      cancelText: 'Hủy',
      onOk: async () => {
        try {
          const res = await userService.lockUser(record.id!);

          if (res.status) {
            message.success(record.lockoutEnabled ? 'Mở khóa thành công' : 'Khóa thành công');
            setSearch((prev) => ({ ...prev }));
          } else {
            message.error(res.message || 'Thao tác thất bại');
          }
        } catch {
          message.error('Lỗi thao tác');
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
      title: 'Tài khoản',
      dataIndex: 'userName',
    },
    {
      title: 'Họ tên',
      dataIndex: 'name',
    },
    {
      title: 'Email',
      dataIndex: 'email',
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phoneNumber',
    },
    {
      title: 'Vai trò',
      dataIndex: 'vaiTro_txt_response',
      render: (_: any, record: IAppUserDto) =>
        record.listRole?.map((role, i) => (
          <Tag color="cyan" key={i}>
            {role}
          </Tag>
        )),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'lockoutEnabled',
      width: 120,
      render: (v: boolean) =>
        v ? <Tag color="error">Khóa</Tag> : <Tag color="success">Hoạt động</Tag>,
    },
    {
      title: 'Thao tác',
      width: 160,
      render: (_: any, record: IAppUserDto) => (
        <Space>
          <Button
            size="small"
            type="primary"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Sửa
          </Button>
          <Button size="small" icon={<TeamOutlined />} onClick={() => handleEditUserRole(record)}>
            Phân quyền
          </Button>
          <Button
            size="small"
            danger={!record.lockoutEnabled}
            type={record.lockoutEnabled ? 'default' : 'dashed'}
            icon={record.lockoutEnabled ? <UnlockOutlined /> : <LockOutlined />}
            onClick={() => handleToggleLock(record)}
          >
            {record.lockoutEnabled ? 'Mở khóa' : 'Khóa'}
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

  const handleEditUserRoleSuccess = () => {
    setIsOpenEditUserRole(false);
    setCurrentDetailUser(null);
    fetchUsers();
  };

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
            placeholder="Tìm theo tài khoản / email..."
            value={search.searchText}
            onChange={(e) =>
              setSearch((prev) => ({
                ...prev,
                searchText: e.target.value,
                pageIndex: 1, // reset page
              }))
            }
            onPressEnter={() =>
              setSearch((prev) => ({
                ...prev,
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
        onSubmit={handleSubmit}
      />

      {currentDetailUser && (
        <EditUserRoleModal
          user={currentDetailUser}
          isOpen={isOpenEditUserRole}
          onClose={() => {
            setIsOpenEditUserRole(false);
            setCurrentDetailUser(null);
          }}
          onSuccess={handleEditUserRoleSuccess}
        />
      )}
    </div>
  );
};

export default withAuthorization(QLNguoiDung, 'QLNguoiDung');
