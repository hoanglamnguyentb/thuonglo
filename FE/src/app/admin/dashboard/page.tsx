'use client';

import AutoBreadcrumb from '@/components/util-compenents/Breadcrumb';
import dashboardService, {
  IMonthlyChartDto,
  ISummaryDataDto,
} from '@/services/dashboard/dashboard.service';
import { IDonHangDto } from '@/services/donHang/donHang.service';
import { formatCurrencyVND } from '@/utils/format';
import {
  CreditCardOutlined,
  DollarCircleOutlined,
  ShoppingCartOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useEffect, useState } from 'react';
import DashboardCard from './components/DashboardCard';
import DoanhThuTheoThang from './components/DoanhThuTheoThang';
import DonHang from './components/DonHang';
import GiaoDichTrungGian from './components/GiaoDichTrungGian';

export default function Dashboard() {
  const [summary, setSummary] = useState<ISummaryDataDto>();
  const [revenue, setRevenue] = useState<IMonthlyChartDto[]>([]);
  const [orders, setOrders] = useState<IDonHangDto[]>([]);

  useEffect(() => {
    fetchSummary();
    fetchRevenue();
    fetchOrders();
  }, []);

  const fetchSummary = async () => {
    const res = await dashboardService.getKpi();
    if (res.status) {
      setSummary(res.data);
    }
  };

  const fetchRevenue = async () => {
    const res = await dashboardService.getRevenue();
    if (res.status) {
      setRevenue(res.data);
    }
  };

  const fetchOrders = async () => {
    const res = await dashboardService.getRevenue();
    if (res.status) {
      setRevenue(res.data);
    }
  };

  return (
    <>
      <AutoBreadcrumb />

      {/* KPI */}
      <div className="grid grid-cols-4 gap-4 my-4">
        <DashboardCard
          value={formatCurrencyVND(summary?.revenueToday)}
          label="Doanh thu hôm nay"
          bgColor="rgb(0, 188, 255)"
          icon={<DollarCircleOutlined />}
        />

        <DashboardCard
          value={summary?.orderCount.toLocaleString('vi-VN')}
          label="Giao dịch mua bán"
          bgColor="rgb(0, 212, 146)"
          icon={<ShoppingCartOutlined />}
        />

        <DashboardCard
          value={summary?.accountsSoldCount.toLocaleString('vi-VN')}
          label="Tài khoản đã bán"
          bgColor="rgb(255, 173, 22)"
          icon={<UserOutlined />}
        />

        <DashboardCard
          value={summary?.transactionCount.toLocaleString('vi-VN')}
          label="Giao dịch trung gian"
          bgColor="rgb(255, 99, 126)"
          icon={<CreditCardOutlined />}
        />
      </div>

      {/* Chart */}
      <div>
        <GiaoDichTrungGian></GiaoDichTrungGian>
        <DonHang></DonHang>
        <DoanhThuTheoThang></DoanhThuTheoThang>
      </div>
    </>
  );
}

function KpiCard({ title, value }: { title: string; value?: number }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-2xl font-semibold">{value?.toLocaleString() ?? 0}</div>
    </div>
  );
}
