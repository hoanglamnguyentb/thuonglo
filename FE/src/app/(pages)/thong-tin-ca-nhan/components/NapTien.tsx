import { Divider } from 'antd';
import React from 'react';

const NapTien = () => {
  return (
    <div className=" py-4">
      <div className="text-2xl uppercase"></div>
      <Divider className="bg-white"></Divider>
      <div className="space-y-3">
        <div className="flex justify-between">
          <span>ID của bạn</span>
          <span className="font-semibold">16</span>
        </div>

        <div className="flex justify-between">
          <span>Tên tài khoản</span>
          <span className="font-semibold">Lam Nguyễn Hoàng</span>
        </div>

        <div className="flex justify-between">
          <span>Số dư tài khoản</span>
          <span className="font-semibold text-green-400">338.300 đ</span>
        </div>
      </div>
    </div>
  );
};

export default NapTien;
