'use client';

import Flex from '@/components/shared-components/Flex';
import AutoBreadcrumb from '@/components/util-compenents/Breadcrumb';

import { DropdownOptionTree, ResponsePageInfo } from '@/types/general';
import withAuthorization from '@/libs/authentication';
import { setIsLoading } from '@/store/general/GeneralSlice';
import { useSelector } from '@/store/hooks';
import { AppDispatch } from '@/store/store';

import {
  CloseOutlined,
  DeleteOutlined,
  DownOutlined,
  EditOutlined,
  EyeOutlined,
  PlusCircleOutlined,
  SearchOutlined,
} from '@ant-design/icons';

import {
  Button,
  Card,
  Dropdown,
  FormProps,
  MenuProps,
  Modal,
  Pagination,
  Space,
  Table,
  TableProps,
} from 'antd';

import { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'next/navigation';
import { toast } from 'react-toastify';
import classes from '../page.module.css';
import Search from '../search';
import DuLieuDanhMucDetail from '../detail';
import duLieuDanhMucService, {
  IDM_DuLieuDanhMucDto,
  IDM_DuLieuDanhMucSearchRequest,
  IUpsertDM_DuLieuDanhMucRequest,
} from '@/services/duLieuDanhMuc/duLieuDanhMuc.service';

import UpsertModal from '../modals/UpsertModal';

const DuLieuDanhMuc: React.FC = () => {
  /* ------------------ ROUTE PARAM ------------------ */
  const params = useParams();
  const groupId = params?.id?.toString() ?? '';

  /* ------------------ STORE ------------------ */
  const dispatch = useDispatch<AppDispatch>();
  const loading = useSelector((state) => state.general.isLoading);

  /* ------------------ STATE ------------------ */
  const [listData, setListData] = useState<IDM_DuLieuDanhMucDto[]>([]);
  const [dataPage, setDataPage] = useState<ResponsePageInfo>();

  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [searchValues, setSearchValues] = useState<IDM_DuLieuDanhMucSearchRequest>({
    groupId,
    pageIndex: 1,
    pageSize: 20,
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<IDM_DuLieuDanhMucDto | null>(null);

  const [detailItem, setDetailItem] = useState<IDM_DuLieuDanhMucDto>();
  const [detailOpen, setDetailOpen] = useState(false);

  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [departmentDropdown, setDepartmentDropdown] = useState<DropdownOptionTree[]>([]);

  /* ------------------ TABLE COLUMNS ------------------ */
  const columns: TableProps<IDM_DuLieuDanhMucDto>['columns'] = [
    {
      title: 'STT',
      align: 'center',
      render: (_: any, __: any, index: number) => (pageIndex - 1) * pageSize + index + 1,
    },
    { title: 'Tên', dataIndex: 'name' },
    { title: 'Mã', dataIndex: 'code', align: 'center' },
    { title: 'Thứ tự', dataIndex: 'priority', align: 'center' },
    { title: 'Ghi chú', dataIndex: 'note' },
    {
      title: 'Thao tác',
      align: 'center',
      fixed: 'right',
      render: (_: any, record) => {
        const items: MenuProps['items'] = [
          {
            key: 'edit',
            label: 'Chỉnh sửa',
            icon: <EditOutlined />,
            onClick: () => {
              setEditingItem(record);
              setModalOpen(true);
            },
          },
          {
            key: 'detail',
            label: 'Chi tiết',
            icon: <EyeOutlined />,
            onClick: () => {
              setDetailItem(record);
              setDetailOpen(true);
            },
          },
          { type: 'divider' },
          {
            key: 'delete',
            label: 'Xóa',
            danger: true,
            icon: <DeleteOutlined />,
            onClick: () => setDeleteId(record.id ?? null),
          },
        ];

        return (
          <Dropdown menu={{ items }}>
            <Button size="small">
              <Space>
                Thao tác
                <DownOutlined />
              </Space>
            </Button>
          </Dropdown>
        );
      },
    },
  ];

  /* ------------------ API ------------------ */
  const fetchData = useCallback(
    async (override?: IDM_DuLieuDanhMucSearchRequest) => {
      dispatch(setIsLoading(true));
      try {
        const payload = override ?? {
          ...searchValues,
          pageIndex,
          pageSize,
        };

        const res = await duLieuDanhMucService.getData(payload);
        if (res?.data) {
          setListData(res.data.items);
          setDataPage(res.data);
        }
      } finally {
        dispatch(setIsLoading(false));
      }
    },
    [dispatch, pageIndex, pageSize, searchValues]
  );

  /* ------------------ CRUD HANDLERS ------------------ */
  const handleSubmit = async (values: IUpsertDM_DuLieuDanhMucRequest) => {
    const res = editingItem
      ? await duLieuDanhMucService.update(values)
      : await duLieuDanhMucService.create(values);

    if (res.status) {
      toast.success(editingItem ? 'Cập nhật thành công' : 'Thêm mới thành công');
      setModalOpen(false);
      setEditingItem(null);
      fetchData();
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    const res = await duLieuDanhMucService.delete(deleteId);
    if (res.status) {
      toast.success('Xóa thành công');
      fetchData();
    }
    setDeleteId(null);
  };

  /* ------------------ EFFECT ------------------ */
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  /* ------------------ RENDER ------------------ */
  return (
    <>
      <Flex justifyContent="space-between" className="mb-2">
        <AutoBreadcrumb />
        <div>
          <Button
            size="small"
            type="primary"
            icon={isSearchOpen ? <CloseOutlined /> : <SearchOutlined />}
            className={classes.mgright5}
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            {isSearchOpen ? 'Ẩn tìm kiếm' : 'Tìm kiếm'}
          </Button>

          <Button
            size="small"
            type="primary"
            icon={<PlusCircleOutlined />}
            onClick={() => setModalOpen(true)}
          >
            Thêm mới
          </Button>
        </div>
      </Flex>

      {isSearchOpen && (
        <Search
          groupId={groupId}
          pageIndex={pageIndex}
          pageSize={pageSize}
          onFinish={(values) => {
            setSearchValues(values);
            fetchData(values);
          }}
        />
      )}

      <UpsertModal
        open={modalOpen}
        groupId={groupId}
        data={editingItem}
        departmentDropdown={departmentDropdown}
        onCancel={() => {
          setModalOpen(false);
          setEditingItem(null);
        }}
        onSubmit={handleSubmit}
      />

      <DuLieuDanhMucDetail
        isOpen={detailOpen}
        DuLieuDanhMuc={detailItem}
        onClose={() => setDetailOpen(false)}
      />

      {deleteId && (
        <Modal
          open
          title="Xác nhận xóa"
          okText="Xóa"
          cancelText="Hủy"
          onOk={handleDelete}
          onCancel={() => setDeleteId(null)}
        >
          Bạn có chắc chắn muốn xóa mục này?
        </Modal>
      )}

      <Card className={classes.customCardShadow}>
        <Table
          bordered
          columns={columns}
          dataSource={listData}
          rowKey="id"
          loading={loading}
          pagination={false}
        />

        <Pagination
          className="mt-2"
          total={dataPage?.totalCount}
          pageSize={pageSize}
          current={pageIndex}
          size="small"
          showTotal={(t, r) => `${r[0]}-${r[1]} / ${t}`}
          onChange={(p) => setPageIndex(p)}
          onShowSizeChange={(_, s) => setPageSize(s)}
        />
      </Card>
    </>
  );
};

export default withAuthorization(DuLieuDanhMuc, '');
