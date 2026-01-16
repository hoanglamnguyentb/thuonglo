import notificationService, {
  INotificationDto,
  INotificationSearchRequest,
} from '@/services/notification/notification.service';
import { useDispatch } from '@/store/hooks';
import { markAsRead } from '@/store/notification/notificationSlice';
import formatDate from '@/utils/formatDate';
import { Button, Divider, message, Pagination, Table, TableProps, Tag } from 'antd';
import { useCallback, useEffect, useState } from 'react';

const ThongBao = () => {
  const dispatch = useDispatch();
  const [search, setSearch] = useState<INotificationSearchRequest>({
    pageIndex: 1,
    pageSize: 5,
  });
  const [totalCount, setTotalCount] = useState(0);
  const [data, setData] = useState<INotificationDto[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await notificationService.getNotification(search);

      if (res.status) {
        setData(res.data.items);
        setTotalCount(res.data.totalCount || 0);
      } else {
        message.error(res.message || 'Lỗi tải thông báo');
      }
    } catch {
      message.error('Lỗi tải thông báo');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleMarkAsRead = async (id: string) => {
    try {
      const res = await notificationService.markAsRead(id);
      if (res.status) {
        setData((prev) => prev.map((item) => (item.id === id ? { ...item, isRead: true } : item)));
        dispatch(markAsRead(id));
      }
    } catch {
      message.error('Không thể đánh dấu đã đọc');
    }
  };

  const columns: TableProps<INotificationDto>['columns'] = [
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
      title: 'Tiêu đề',
      dataIndex: 'tieuDe',
      key: 'tieuDe',
    },
    {
      title: 'Nội dung',
      dataIndex: 'noiDung',
      key: 'noiDung',
    },
    {
      title: 'Ngày',
      dataIndex: 'createdDate',
      key: 'createdDate',
      width: 120,
      render: (_: any, record: any) => formatDate(record.createdDate),
    },
    {
      title: 'Trạng thái',
      key: 'isRead',
      width: 120,
      render: (_: any, record: any) =>
        record.isRead ? <Tag color="green">Đã đọc</Tag> : <Tag color="red">Chưa đọc</Tag>,
    },
    {
      title: 'Hành động',
      key: 'action',
      width: 160,
      render: (_: any, record: any) => (
        <Button
          type="primary"
          size="small"
          disabled={record.isRead}
          onClick={() => handleMarkAsRead(record.id)}
        >
          Đánh dấu đã đọc
        </Button>
      ),
    },
  ];
  return (
    <>
      <div className="text-2xl uppercase">Thông báo</div>
      <Divider className="bg-white"></Divider>
      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        loading={loading}
        pagination={false}
        bordered
        scroll={{ x: 'max-content' }}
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
      </div>{' '}
    </>
  );
};

export default ThongBao;
