import { Divider, Table, Tag } from 'antd';
import React from 'react';

const LichSuBienDongSoDu = () => {
  const dataSource = [
    {
      key: '1',
      id: 201,
      type: 'Nạp tiền',
      change: 100000,
      balanceBefore: 238300,
      balanceAfter: 338300,
      reason: 'Nạp tiền qua Momo',
      date: '15/12/2025 14:30',
    },
    {
      key: '2',
      id: 202,
      type: 'Mua dịch vụ',
      change: -20000,
      balanceBefore: 258300,
      balanceAfter: 238300,
      reason: 'Mua tài khoản Netflix',
      date: '14/12/2025 09:20',
    },
    {
      key: '3',
      id: 203,
      type: 'Hoàn tiền',
      change: 50000,
      balanceBefore: 188300,
      balanceAfter: 238300,
      reason: 'Hoàn tiền giao dịch lỗi',
      date: '13/12/2025 18:10',
    },
  ];

  const columns = [
    {
      title: 'Mã BD',
      dataIndex: 'id',
      key: 'id',
      width: 90,
    },
    {
      title: 'Loại biến động',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: 'Số tiền thay đổi',
      dataIndex: 'change',
      key: 'change',
      render: (value: any) => (
        <span className={value > 0 ? 'text-green-400 font-semibold' : 'text-red-400 font-semibold'}>
          {value > 0 ? '+' : ''}
          {value.toLocaleString()} đ
        </span>
      ),
    },
    {
      title: 'Số dư trước',
      dataIndex: 'balanceBefore',
      key: 'balanceBefore',
      render: (value: any) => `${value.toLocaleString()} đ`,
    },
    {
      title: 'Số dư sau',
      dataIndex: 'balanceAfter',
      key: 'balanceAfter',
      render: (value: any) => `${value.toLocaleString()} đ`,
    },
    {
      title: 'Lý do',
      dataIndex: 'reason',
      key: 'reason',
    },
    {
      title: 'Thời gian',
      dataIndex: 'date',
      key: 'date',
      width: 170,
    },
  ];

  return (
    <div className="py-4 text-white">
      <div className="text-2xl uppercase mb-2">Lịch sử biến động số dư</div>

      <Divider className="bg-white opacity-30" />

      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={{ pageSize: 5 }}
        scroll={{ x: 'max-content' }}
      />
    </div>
  );
};

export default LichSuBienDongSoDu;
