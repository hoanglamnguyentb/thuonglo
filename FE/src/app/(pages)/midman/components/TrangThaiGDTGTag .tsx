import React from 'react';
import {
  CheckCircleFilled,
  ClockCircleFilled,
  SyncOutlined,
  CloseCircleFilled,
  DollarCircleFilled,
} from '@ant-design/icons';
import TrangThaiGDTGConstant from '@/constants/TrangThaiGDTGConstant';

/* ================= STYLE MAP ================= */
const TrangThaiGDTGStyleMap: Record<
  string,
  {
    icon: React.ReactNode;
    className: string;
  }
> = {
  MOI_TAO: {
    icon: <ClockCircleFilled />,
    className: 'bg-gray-900/40 text-gray-400',
  },
  DA_NHAN_TIEN: {
    icon: <DollarCircleFilled />,
    className: 'bg-blue-900/40 text-blue-400',
  },
  DANG_XU_LY: {
    icon: <SyncOutlined spin />,
    className: 'bg-purple-900/40 text-purple-400',
  },
  HOAN_THANH: {
    icon: <CheckCircleFilled />,
    className: 'bg-green-900/40 text-green-400',
  },
  HUY: {
    icon: <CloseCircleFilled />,
    className: 'bg-red-900/40 text-red-400',
  },
};

/* ================= COMPONENT ================= */
const TrangThaiGDTGTag = ({ trangThai }: { trangThai?: string }) => {
  const status = trangThai || TrangThaiGDTGConstant.MOI_TAO;

  const style = TrangThaiGDTGStyleMap[status] || TrangThaiGDTGStyleMap.MOI_TAO;

  return (
    <span
      className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${style.className}`}
    >
      {style.icon}
      {TrangThaiGDTGConstant.getDisplayName(status)}
    </span>
  );
};

export default TrangThaiGDTGTag;
