/* eslint-disable @next/next/no-img-element */
'use client';

import AutoBreadcrumb from '@/components/util-compenents/Breadcrumb';
import TrangThaiGDGConstant from '@/constants/TrangThaiGDTGConstant';
import withAuthorization from '@/libs/authentication';
import giaoDichTrungGianService, {
  IGiaoDichTrungGianDto,
  IGiaoDichTrungGianSearchRequest,
} from '@/services/giaoDichTrungGian/giaoDichTrungGian.service';
import { setIsLoading } from '@/store/general/GeneralSlice';
import { AppDispatch } from '@/store/store';
import {
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  ExclamationCircleFilled,
  PlusCircleOutlined,
  ShoppingCartOutlined,
} from '@ant-design/icons';
import {
  Button,
  Card,
  Form,
  Input,
  Modal,
  Pagination,
  Select,
  Space,
  Table,
  TableColumnsType,
  Tag,
  Typography,
  message,
} from 'antd';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import UpsertModal from './modals/UpsertModal';
import formatDate from '@/utils/formatDate';
import QrImage from '@/app/(pages)/components/QrImage';
import { paymentInfo } from '@/configs/payment.config';
import { facebookFanpage } from '@/configs/facebook.config';
import { midmanList } from '@/configs/midman.config';
import TrangThaiGDTGConstant from '@/constants/TrangThaiGDTGConstant';
const domain = process.env.NEXT_PUBLIC_DOMAIN ?? 'https://shopkhiemtran.com';

const { Paragraph, Text } = Typography;

const { confirm } = Modal;

const QLGiaoDichTrungGian: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [data, setData] = useState<IGiaoDichTrungGianDto[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<IGiaoDichTrungGianDto | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const [form] = Form.useForm();
  const [search, setSearch] = useState<IGiaoDichTrungGianSearchRequest>({
    pageIndex: 1,
    pageSize: 20,
    searchText: '',
    trangThaiGiaoDich: TrangThaiGDGConstant.MOI_TAO,
  });
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const fetchData = async () => {
    dispatch(setIsLoading(true));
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
      dispatch(setIsLoading(false));
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const handleCreate = () => {
    setEditingItem(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (item: IGiaoDichTrungGianDto) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDownload = async (id: string, maGiaoDich: string) => {
    try {
      setDownloadingId(id);

      const blob = await giaoDichTrungGianService.downloadQR(id);

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `QR_${maGiaoDich}.png`;
      a.click();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      message.error('Lỗi tải xuống');
    } finally {
      setDownloadingId(null);
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      if (editingItem) {
        const res = await giaoDichTrungGianService.update(editingItem.id, values);
        if (res.status) {
          message.success('Cập nhật giao dịch thành công');
        } else {
          message.error(res.message);
        }
      } else {
        await giaoDichTrungGianService.create(values);
        message.success('Tạo giao dịch thành công');
      }

      setIsModalOpen(false);
      fetchData();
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
          const res = await giaoDichTrungGianService.delete(id);
          if (res.status) {
            message.success('Xóa thành công');
            fetchData();
          } else {
            message.error('Xóa thất bại');
          }
        } catch {
          message.error('Lỗi xóa');
        }
      },
    });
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

  const columns: TableColumnsType<IGiaoDichTrungGianDto> = [
    {
      title: 'STT',
      width: 60,
      render: (_: any, __: any, index: number) =>
        (search.pageIndex - 1) * search.pageSize + index + 1,
    },
    {
      title: (
        <>
          <div>Mã giao dịch</div>
          <div>Ngày giao dịch</div>
        </>
      ),
      dataIndex: 'maGiaoDich',
      key: 'maGiaoDich',
      render: (_: any, r: IGiaoDichTrungGianDto) => (
        <div className="text-center">
          <Paragraph copyable={{ text: `${domain}/midman?initialCode=${r.maGiaoDich}` }}>
            #{r.maGiaoDich}
          </Paragraph>
          {/* <div onCopy={} className="font-semibold"></div> */}
          <div>{formatDate(r.createdDate ?? '')}</div>
          <QrImage
            account={paymentInfo}
            typeVietQr={'qr_only'}
            amount={r.tongTien}
            addInfo={r.noiDungChuyenKhoan}
            size={80}
            showDownload={false}
            downloadFileName={`QR_${r.maGiaoDich}.png`}
            avatarSrc={facebookFanpage[0].avatar}
            preview={false}
          ></QrImage>
          <Button
            size="small"
            icon={<DownloadOutlined />}
            loading={downloadingId === r.id}
            onClick={() => handleDownload(r.id, r.maGiaoDich)}
          >
            Tải ảnh
          </Button>
        </div>
      ),
    },
    {
      title: 'Bên mua',
      key: 'benMua',
      render: (_: any, r: IGiaoDichTrungGianDto) => (
        <div className="flex gap-2 items-center">
          <img
            src={r.avatarBenMua ?? '/img/avatar.png'}
            alt={r.tenBenMua}
            className="w-8 h-8 rounded-full ring-1 ring-primary"
          />
          <Space direction="vertical" size={0}>
            <Link href={r.facebookBenMua ?? '/'} target="_blank" rel="noopener noreferrer">
              {r.tenBenMua}
            </Link>
            <span>UID: {r.uidBenMua}</span>
          </Space>
        </div>
      ),
    },
    {
      title: 'Trung gian',
      key: 'midman',
      width: 220,
      render: (_: any, r: IGiaoDichTrungGianDto) => {
        const midman = midmanList.find((m) => m.uid === r.midmanUid);

        if (!midman) {
          return <span className="text-gray-400">-</span>;
        }

        return (
          <div className="flex gap-2 items-center">
            <img
              src={midman.avatar}
              alt={midman.name}
              className="w-8 h-8 rounded-full ring-1 ring-primary"
            />
            <div className="flex flex-col">
              <span className="font-medium">{midman.name}</span>
              <span className="text-xs text-gray-500 break-all">UID: {midman.uid}</span>
            </div>
          </div>
        );
      },
    },
    {
      title: 'Bên bán',
      key: 'benBan',
      render: (_: any, r: IGiaoDichTrungGianDto) => (
        <div className="flex gap-2 items-center">
          <img
            src={r.avatarBenBan ?? '/img/avatar.png'}
            alt={r.tenBenBan}
            className="w-8 h-8 rounded-full ring-1 ring-primary"
          />
          <Space direction="vertical" size={0}>
            <Link href={r.facebookBenBan ?? '/'}>{r.tenBenBan}</Link>
            <span>UID: {r.uidBenBan}</span>
          </Space>
        </div>
      ),
    },
    {
      title: 'Số tiền',
      key: 'tien',
      width: 200,
      render: (_: any, r: IGiaoDichTrungGianDto) => (
        <div className="flex flex-col gap-1">
          <div className="flex justify-between">
            <span className="text-xs text-gray-500">Giao dịch</span>
            <span className="font-medium text-blue-600">{r.soTien?.toLocaleString()} đ</span>
          </div>

          <div className="flex justify-between">
            <span className="text-xs text-gray-500">Phí</span>
            <span className="font-medium text-orange-500">
              {r.phiTrungGian?.toLocaleString()} đ
            </span>
          </div>

          <div className="flex justify-between border-t pt-1 mt-1">
            <span className="text-xs font-semibold">Tổng</span>
            <span className="font-semibold text-green-600">{r.tongTien?.toLocaleString()} đ</span>
          </div>
        </div>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThaiGiaoDich',
      key: 'trangThaiGiaoDich',
      render: (v: string) => TrangThaiGDGConstant.getTag(v),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 160,
      fixed: 'right',
      render: (_: any, record: IGiaoDichTrungGianDto) => {
        const isHoanThanh = record.trangThaiGiaoDich === TrangThaiGDTGConstant.HOAN_THANH;
        return (
          <>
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
            <div className="mt-2 text-center">
              <Button
                type="primary"
                size="small"
                icon={<ShoppingCartOutlined />}
                disabled={isHoanThanh}
                onClick={() => showHoanThanhConfirm(record)}
              >
                {isHoanThanh ? 'Đã hoàn thành' : 'Hoàn thành'}
              </Button>
            </div>
          </>
        );
      },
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
          <div className="flex gap-2">
            <Input
              placeholder="Tìm mã giao dịch / tên..."
              style={{ width: 260 }}
              value={search.searchText}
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
            <Select
              options={TrangThaiGDGConstant.getDropdownList()}
              defaultValue={search.trangThaiGiaoDich}
              onChange={(value) =>
                setSearch((prev) => ({
                  ...prev,
                  pageIndex: 1,
                  trangThaiGiaoDich: value,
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
      </Card>

      <UpsertModal
        open={isModalOpen}
        data={editingItem}
        onCancel={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default withAuthorization(QLGiaoDichTrungGian, '');
