import { useEffect, useState } from 'react';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';
import { LineChartOutlined } from '@ant-design/icons';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import dashboardService, { IMonthlyChartDto } from '@/services/dashboard/dashboard.service';
import { formatCurrencyVND } from '@/utils/format';
import type { RangePickerProps } from 'antd/es/date-picker';

const { RangePicker } = DatePicker;

const DoanhThuTheoKhoangNgay = () => {
  const [revenue, setRevenue] = useState<IMonthlyChartDto[]>([]);
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>([
    dayjs().startOf('year'),
    dayjs().endOf('year'),
  ]);

  useEffect(() => {
    if (!dateRange) return;

    fetchRevenueByDateRange(dateRange[0].format('YYYY-MM-DD'), dateRange[1].format('YYYY-MM-DD'));
  }, [dateRange]);

  // Gọi API theo khoảng ngày
  const fetchRevenueByDateRange = async (fromDate: string, toDate: string) => {
    const res = await dashboardService.getRevenue(fromDate, toDate);
    console.log('RES', res);
    if (res.status) {
      setRevenue(res.data);
    }
  };

  const handleRangeChange: RangePickerProps['onChange'] = (dates) => {
    if (!dates || !dates[0] || !dates[1]) return;
    setDateRange([dates[0], dates[1]]);
  };

  return (
    <div className="bg-white p-4 rounded mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold uppercase flex items-center gap-2">
          <LineChartOutlined /> Doanh thu theo tháng
        </h3>

        <RangePicker value={dateRange} onChange={handleRangeChange} format="DD/MM/YYYY" />
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={revenue}>
          <CartesianGrid strokeDasharray="3 3" />

          {/* XAxis theo ngày */}
          <XAxis dataKey="date" tickFormatter={(value) => dayjs(value).format('MM/YYYY')} />

          <YAxis tickFormatter={(value) => value.toLocaleString('vi-VN')} />

          <Tooltip
            formatter={(value: number, name: string) => [
              formatCurrencyVND(value),
              name === 'revenue' ? 'Doanh thu' : 'Lợi nhuận',
            ]}
            labelFormatter={(label) => `Ngày ${dayjs(label).format('DD/MM/YYYY')}`}
          />

          <Legend
            verticalAlign="top"
            align="right"
            formatter={(value) => (value === 'revenue' ? 'Doanh thu' : 'Lợi nhuận')}
          />

          <Line type="monotone" dataKey="revenue" stroke="#8884d8" name="Doanh thu" />
          <Line type="monotone" dataKey="profit" stroke="#82ca9d" name="Lợi nhuận" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DoanhThuTheoKhoangNgay;
