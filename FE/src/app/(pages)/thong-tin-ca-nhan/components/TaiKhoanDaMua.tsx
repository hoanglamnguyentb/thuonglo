import donHangService from '@/services/donHang/donHang.service';
import taiKhoanService, {
  ITaiKhoanDto,
  ITaiKhoanSearchRequest,
  ITaiKhoanThongTinBanGiaoDto,
} from '@/services/taiKhoan/taiKhoan.service';
import formatDate from '@/utils/formatDate';
import { Button, Descriptions, Divider, message, Modal, Pagination, Table } from 'antd';
import { TableProps } from 'antd/lib';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { Typography } from 'antd';
import { FacebookFilled } from '@ant-design/icons';
import { facebookFanpage } from '@/configs/facebook.config';

const { Text } = Typography;

const TaiKhoanDaMua = () => {
  const router = useRouter();
  const [data, setData] = useState<any[]>([]);
  const [search, setSearch] = useState<ITaiKhoanSearchRequest>({
    pageIndex: 1,
    pageSize: 5,
  });
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [openThongTinModal, setOpenThongTinModal] = useState(false);
  const [thongTin, setThongTin] = useState<ITaiKhoanThongTinBanGiaoDto | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await donHangService.getListTaiKhoanDaMua(search);

      if (res.status) {
        setData(res.data.items);
        setTotalCount(res.data.totalCount || 0);
      } else {
        message.error(res.message || 'Lỗi tải tài khoản đã mua');
      }
    } catch {
      message.error('Lỗi hệ thống');
    } finally {
      setLoading(false);
    }
  }, [search]);

  const getThongTinTaiKhoan = async (record: any) => {
    try {
      setLoading(true);
      const res = await taiKhoanService.getThongTinTaiKhoan(record.id);
      if (!res.status) {
        message.error(res.message || 'Không lấy được thông tin tài khoản');
        return;
      }
      setThongTin(res.data);
      setOpenThongTinModal(true);
    } catch (error) {
      message.error('Lỗi hệ thống');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const columns: TableProps<ITaiKhoanDto>['columns'] = [
    {
      title: 'STT',
      dataIndex: 'id',
      key: 'id',
      width: 0,
      align: 'center',
      render: (_: any, __: any, index: number) =>
        (search.pageIndex - 1) * search.pageSize + index + 1,
    },
    {
      title: (
        <>
          Mã TK <br /> Ngày mua
        </>
      ),
      dataIndex: 'code',
      key: 'code',
      width: 200,
      render: (_: any, record: any) => (
        <Link href={`/chi-tiet-acc/${record.code}`}>
          <span className="font-semibold">#{record.code}</span>
          <small className="block ">{formatDate(record.thoiDiemBan)}</small>
        </Link>
      ),
    },
    // {
    //   title: 'Tài khoản',
    //   dataIndex: 'username',
    //   key: 'username',
    // },
    // {
    //   title: 'Mật khẩu',
    //   dataIndex: 'password',
    //   key: 'password',
    // },
    {
      title: 'Giá mua',
      dataIndex: 'giaGoc',
      key: 'giaGoc',
      render: (_: any, record: any) => (
        <span className="font-semibold">
          {record.giaKhuyenMai.toLocaleString() ?? record.giaGoc.toLocaleString()}đ
        </span>
      ),
    },
    {
      title: 'Hành động',
      key: 'action',
      width: 150,
      fixed: 'right',
      render: (_: any, record: any) => (
        <Button danger size="small" onClick={() => getThongTinTaiKhoan(record)}>
          Nhận thông tin
        </Button>
      ),
    },
  ];

  return (
    <div className="py-4 text-white">
      <div className="text-2xl uppercase mb-2">Tài khoản đã mua</div>

      <Divider className="bg-white opacity-30" />

      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={false}
        bordered
        scroll={{ x: 'max-content' }}
      />

      <div className="flex justify-end mt-4">
        <Pagination
          current={search.pageIndex}
          pageSize={search.pageSize}
          total={totalCount}
          onChange={(page) => {
            setSearch({ ...search, pageIndex: page });
          }}
          onShowSizeChange={(_, size) => {
            setSearch({ ...search, pageSize: size, pageIndex: 1 });
          }}
        />
      </div>

      {thongTin && (
        <Modal
          open={openThongTinModal}
          title="Thông tin tài khoản"
          footer={null}
          destroyOnClose
          onCancel={() => {
            setOpenThongTinModal(false);
            setThongTin(null);
          }}
          style={{ top: 20 }}
        >
          {thongTin && (
            <div className="space-y-4">
              {/* Mã tài khoản + thời điểm bán */}
              <div>
                <p>
                  <b>Mã tài khoản:</b>{' '}
                  <Text copyable className="font-semibold">
                    #{thongTin.code}
                  </Text>
                </p>
                <p>
                  <b>Mã đơn hàng:</b>{' '}
                  <Text copyable className="font-semibold text-primary!">
                    #{thongTin.maDonHang}
                  </Text>
                </p>
                <p className="text-sm text-gray-400">
                  <b>Thời điểm bán:</b> {formatDate(thongTin.thoiDiemBan ?? '')}
                </p>
              </div>

              <Divider />

              {/* Thông tin đăng nhập */}
              <div>
                <h4 className="mb-2">🔐 Thông tin đăng nhập</h4>

                <p>
                  <b>Tài khoản:</b> <Text copyable>{thongTin.loginUser}</Text>
                </p>

                <p>
                  <b>Mật khẩu:</b> <Text copyable>{thongTin.loginPassword}</Text>
                </p>

                <p className="text-orange-500 text-sm mt-1">
                  ⚠️ Vui lòng đăng nhập và kiểm tra ngay sau khi nhận thông tin.
                </p>
              </div>

              <Divider />

              {/* Hướng dẫn */}
              <div>
                <h4 className="mb-2">📌 Hướng dẫn hoàn tất bàn giao</h4>
                <ol className="list-decimal ml-5 space-y-1">
                  <li>Đăng nhập vào game để kiểm tra tài khoản.</li>
                  <li>
                    Gửi <b>mã đơn hàng</b> kèm <b>ảnh bill thanh toán thành công</b> qua{' '}
                    <b>Fanpage của shop</b>.
                  </li>
                  <li>
                    Nhân viên hỗ trợ sẽ giúp bạn <b>đổi mật khẩu / email / bảo mật</b> để hoàn tất
                    bàn giao.
                  </li>
                </ol>
              </div>

              <Divider />

              {/* Thời gian hỗ trợ */}
              <div>
                <h4 className="mb-2">⏱ Thời gian hỗ trợ</h4>
                <ul className="list-disc ml-5 space-y-1">
                  <li>
                    Thời gian hỗ trợ: <b>08:00 – 23:00</b> hằng ngày
                  </li>
                  <li>
                    Vui lòng liên hệ trong vòng <b>24 giờ</b> kể từ lúc thanh toán
                  </li>
                  <li className="text-red-500">
                    Quá thời gian trên, shop không cam kết hỗ trợ lại thông tin tài khoản
                  </li>
                </ul>
              </div>

              <Divider />

              {/* Nút fanpage */}
              <div className="text-center">
                <Button
                  type="primary"
                  href={facebookFanpage[0].link}
                  target="_blank"
                  icon={<FacebookFilled />}
                >
                  Liên hệ Fanpage hỗ trợ
                </Button>
              </div>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
};

export default TaiKhoanDaMua;
