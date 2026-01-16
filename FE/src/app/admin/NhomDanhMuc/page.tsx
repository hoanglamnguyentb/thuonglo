'use client';

import Flex from '@/components/shared-components/Flex';
import AutoBreadcrumb from '@/components/util-compenents/Breadcrumb';
import withAuthorization from '@/libs/authentication';
import { setIsLoading } from '@/store/general/GeneralSlice';
import { useSelector } from '@/store/hooks';
import { AppDispatch } from '@/store/store';
import { ResponsePageInfo } from '@/types/general';

import {
  CloseOutlined,
  DeleteOutlined,
  DownOutlined,
  EditOutlined,
  EyeOutlined,
  PlusCircleOutlined,
  SearchOutlined,
  SettingOutlined,
} from '@ant-design/icons';

import {
  Button,
  Card,
  Dropdown,
  FormProps,
  MenuProps,
  Pagination,
  Popconfirm,
  Space,
  Table,
  TableProps,
  message,
} from 'antd';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import classes from './page.module.css';

import NhomDanhMucDetail from './detail';
import Search from './search';

import nhomDanhMucService, {
  IDM_NhomDanhMuccDto,
  IDM_NhomDanhMuccSearchRequest,
  IUpsertDM_NhomDanhMucRequest,
} from '@/services/nhomDanhMuc/nhomDanhMuc.service';
import UpsertModal from './modals/UpsertModal';

const NhomDanhMuc: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const loading = useSelector((state) => state.general.isLoading);

  const [list, setList] = useState<IDM_NhomDanhMuccDto[]>([]);
  const [dataPage, setDataPage] = useState<ResponsePageInfo>();

  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [searchValues, setSearchValues] = useState<IDM_NhomDanhMuccSearchRequest | null>(null);
  const [isPanelVisible, setIsPanelVisible] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<IDM_NhomDanhMuccDto | null>(null);

  const [detailItem, setDetailItem] = useState<IDM_NhomDanhMuccDto | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const [openPopconfirmId, setOpenPopconfirmId] = useState<string | null>(null);

  // ================== TABLE ==================
  const columns: TableProps<IDM_NhomDanhMuccDto>['columns'] = [
    {
      title: 'STT',
      align: 'center',
      render: (_: any, __: any, index: number) => index + 1,
    },
    {
      title: 'Mã nhóm',
      dataIndex: 'groupCode',
    },
    {
      title: 'Tên nhóm',
      dataIndex: 'groupName',
    },
    {
      title: 'Thao tác',
      align: 'center',
      render: (_, record) => {
        const items: MenuProps['items'] = [
          {
            key: 'config',
            label: 'Cấu hình',
            icon: <SettingOutlined />,
            onClick: () => router.push(`/DuLieuDanhMuc/${record.id}`),
          },
          {
            key: 'detail',
            label: 'Chi tiết',
            icon: <EyeOutlined />,
            onClick: () => {
              setDetailItem(record);
              setIsDetailOpen(true);
            },
          },
          {
            key: 'edit',
            label: 'Chỉnh sửa',
            icon: <EditOutlined />,
            onClick: () => {
              setEditingItem(record);
              setIsModalOpen(true);
            },
          },
          { type: 'divider' },
          {
            key: 'delete',
            label: 'Xóa',
            icon: <DeleteOutlined />,
            danger: true,
            onClick: () => setOpenPopconfirmId(record.id ?? ''),
          },
        ];

        return (
          <>
            <Dropdown menu={{ items }} trigger={['click']}>
              <Button size="small">
                <Space>
                  Thao tác <DownOutlined />
                </Space>
              </Button>
            </Dropdown>

            <Popconfirm
              title="Xác nhận xóa"
              okText="Xóa"
              cancelText="Hủy"
              open={openPopconfirmId === record.id}
              onConfirm={() => {
                handleDelete(record.id!);
                setOpenPopconfirmId(null);
              }}
              onCancel={() => setOpenPopconfirmId(null)}
            />
          </>
        );
      },
    },
  ];

  // ================== CRUD ==================
  const fetchData = useCallback(
    async (override?: IDM_NhomDanhMuccSearchRequest) => {
      dispatch(setIsLoading(true));
      try {
        const params = override || {
          pageIndex,
          pageSize,
          ...(searchValues || {}),
        };

        const res = await nhomDanhMucService.getData(params);
        if (res?.data) {
          const data = res.data;
          setList(data.items);
          setDataPage({
            pageIndex: data.pageIndex,
            pageSize: data.pageSize,
            totalCount: data.totalCount,
            totalPage: data.totalPage,
          });
        }
      } finally {
        dispatch(setIsLoading(false));
      }
    },
    [dispatch, pageIndex, pageSize, searchValues]
  );

  const handleDelete = async (id: string) => {
    const res = await nhomDanhMucService.delete(id);
    if (res.status) {
      message.success('Xóa thành công');
      fetchData();
    } else {
      message.error(res.message);
    }
  };

  // ================== SEARCH ==================
  const onFinishSearch: FormProps<IDM_NhomDanhMuccSearchRequest>['onFinish'] = async (values) => {
    setSearchValues(values);
    fetchData(values);
  };

  // ================== MODAL ==================
  const handleSubmit = async (values: IUpsertDM_NhomDanhMucRequest) => {
    if (editingItem) {
      await nhomDanhMucService.update(editingItem.id!, values);
      message.success('Cập nhật nhóm danh mục thành công');
    } else {
      await nhomDanhMucService.create(values);
      message.success('Tạo nhóm danh mục thành công');
    }

    setIsModalOpen(false);
    setEditingItem(null);
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <>
      <Flex justifyContent="space-between" alignItems="center" className="mb-2">
        <AutoBreadcrumb />
        <div>
          <Button
            type="primary"
            size="small"
            icon={isPanelVisible ? <CloseOutlined /> : <SearchOutlined />}
            onClick={() => setIsPanelVisible(!isPanelVisible)}
            className={classes.mgright5}
          >
            {isPanelVisible ? 'Ẩn tìm kiếm' : 'Tìm kiếm'}
          </Button>

          <Button
            type="primary"
            size="small"
            icon={<PlusCircleOutlined />}
            onClick={() => {
              setEditingItem(null);
              setIsModalOpen(true);
            }}
          >
            Thêm mới
          </Button>
        </div>
      </Flex>

      {isPanelVisible && (
        <Search onFinish={onFinishSearch} pageIndex={pageIndex} pageSize={pageSize} />
      )}

      <UpsertModal
        open={isModalOpen}
        data={editingItem}
        onCancel={() => {
          setIsModalOpen(false);
          setEditingItem(null);
        }}
        onSubmit={handleSubmit}
      />

      <NhomDanhMucDetail
        NhomDanhMuc={detailItem}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
      />

      <Card className={classes.customCardShadow}>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={list}
          pagination={false}
          loading={loading}
          bordered
        />

        <Pagination
          className="mt-2"
          total={dataPage?.totalCount}
          pageSize={pageSize}
          showTotal={(total, range) => `${range[0]}-${range[1]} trong ${total} dữ liệu`}
          onChange={setPageIndex}
          onShowSizeChange={(c, s) => {
            setPageIndex(c);
            setPageSize(s);
          }}
          size="small"
          align="end"
        />
      </Card>
    </>
  );
};

export default withAuthorization(NhomDanhMuc, '');
