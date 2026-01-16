'use client';

import { useEffect, useState } from 'react';
import Container from '../components/container/Container';
import ContainerFluid from '../components/container/ContainerFluid';
import { Button, Card, Table, Tag, message, Typography } from 'antd';
import { CopyOutlined, DollarOutlined, UserOutlined } from '@ant-design/icons';
import agencyService, { IAgentStats } from '@/services/agency/agency.service';
import { formatMoney } from '@/utils/format';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

const { Title, Text, Paragraph } = Typography;

const DaiLyPage = () => {
  const [stats, setStats] = useState<IAgentStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [isAgent, setIsAgent] = useState(false);
  const user = useSelector((state: any) => state.auth.user);

  useEffect(() => {
    if (user) {
        fetchStats();
    }
  }, [user]);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await agencyService.getStats();
      if (res.status && res.data) {
        setStats(res.data);
        setIsAgent(true);
      } else {
        setIsAgent(false);
      }
    } catch (error) {
      // Assuming 401 or null means not agent yet or not logged in
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    try {
      const res = await agencyService.register();
      if (res.status) {
        message.success('Đăng ký đại lý thành công!');
        fetchStats();
      } else {
        message.error(res.message || 'Đăng ký thất bại');
      }
    } catch (error) {
      message.error('Lỗi kết nối');
    }
  };

  const copyLink = () => {
    if (stats?.referralCode) {
      const link = `${window.location.origin}?ref=${stats.referralCode}`;
      navigator.clipboard.writeText(link);
      message.success('Đã sao chép link giới thiệu!');
    }
  };

  const columns = [
    {
      title: 'Mã đơn hàng',
      dataIndex: 'orderCode',
      key: 'orderCode',
    },
    {
      title: 'Thời gian',
      dataIndex: 'date',
      key: 'date',
      render: (text: string) => new Date(text).toLocaleString('vi-VN'),
    },
    {
      title: 'Hoa hồng',
      dataIndex: 'amount',
      key: 'amount',
      render: (val: number) => <span className="text-green-600 font-bold">+{formatMoney(val)}</span>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => <Tag color="green">{status}</Tag>,
    },
  ];

  if (!user) {
    return (
        <ContainerFluid>
            <Container className="py-8 text-center text-white">
                <Title level={3} className="text-white">Vui lòng đăng nhập để truy cập trang Đại lý</Title>
            </Container>
        </ContainerFluid>
    )
  }

  return (
    <ContainerFluid className="min-h-screen bg-gray-900">
      <Container className="py-8">
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="text-center mb-8">
            <Title level={2}>Khu vực Đại lý (Agency)</Title>
            <Text type="secondary">Hợp tác cùng ThuongLo.com để gia tăng thu nhập</Text>
          </div>

          {!isAgent && !stats ? (
            <div className="text-center py-12">
              <Paragraph className="text-lg mb-6">
                Bạn chưa đăng ký làm đại lý. Hãy tham gia ngay để nhận hoa hồng hấp dẫn!
              </Paragraph>
              <Button type="primary" size="large" onClick={handleRegister} loading={loading}>
                Đăng ký ngay
              </Button>
            </div>
          ) : (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-full text-blue-600">
                      <DollarOutlined style={{ fontSize: '24px' }} />
                    </div>
                    <div>
                      <Text type="secondary">Tổng hoa hồng</Text>
                      <Title level={4} className="m-0!">{formatMoney(stats?.totalCommission || 0)}</Title>
                    </div>
                  </div>
                </Card>
                <Card>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-100 rounded-full text-green-600">
                      <UserOutlined style={{ fontSize: '24px' }} />
                    </div>
                    <div>
                      <Text type="secondary">Tổng đơn hàng</Text>
                      <Title level={4} className="m-0!">{stats?.totalOrders || 0}</Title>
                    </div>
                  </div>
                </Card>
                <Card>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-100 rounded-full text-purple-600">
                      <CopyOutlined style={{ fontSize: '24px' }} />
                    </div>
                    <div className="w-full">
                      <Text type="secondary">Mã giới thiệu</Text>
                      <div className="flex justify-between items-center mt-1 bg-gray-100 p-2 rounded cursor-pointer" onClick={copyLink}>
                         <code className="text-lg font-bold">{stats?.referralCode}</code>
                         <CopyOutlined />
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Link Share */}
              <Card className="mb-8 bg-blue-50 border-blue-200">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div>
                    <Title level={5} className="m-0!">Link giới thiệu của bạn</Title>
                    <Text>Chia sẻ link này để khách hàng đăng ký và bạn sẽ nhận được hoa hồng.</Text>
                  </div>
                  <Button type="primary" icon={<CopyOutlined />} onClick={copyLink}>
                    Sao chép Link
                  </Button>
                </div>
              </Card>

              {/* History Table */}
              <Title level={4} className="mb-4">Lịch sử hoa hồng</Title>
              <Table 
                dataSource={stats?.history || []} 
                columns={columns} 
                rowKey="orderCode"
                pagination={{ pageSize: 10 }}
                scroll={{ x: true }}
              />
            </>
          )}
        </div>
      </Container>
    </ContainerFluid>
  );
};

export default DaiLyPage;
