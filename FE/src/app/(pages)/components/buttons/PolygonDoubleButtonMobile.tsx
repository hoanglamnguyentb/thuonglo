import React from 'react';
import PolygonButton from './PolygonButton';
import { EyeFilled } from '@ant-design/icons';

type PolygonDoubleButtonProps = {
  onViewClick?: () => void;
  onBuyClick?: () => void;
  viewText?: string;
  buyText?: string;
};

const PolygonDoubleButton: React.FC<PolygonDoubleButtonProps> = ({
  onViewClick,
  onBuyClick,
  viewText = 'Xem chi tiết',
  buyText = 'Mua ngay',
}) => {
  return (
    <PolygonButton
      className="py-0! px-0! w-full"
      border="bg-[#D9D9D9]/20"
      bg="bg-none"
      shadow="bg-none"
    >
      <div className="flex items-center justify-between">
        <span
          onClick={onViewClick}
          className="flex items-center gap-2 pl-6 pr-0 py-2 text-[#8B8B8B] cursor-pointer "
        >
          <EyeFilled />
          {viewText}
        </span>

        <PolygonButton
          onClick={onBuyClick}
          className="ml-2 w-1/2 cursor-pointer font-semibold! uppercase!"
        >
          {buyText}
        </PolygonButton>
      </div>
    </PolygonButton>
  );
};

export default PolygonDoubleButton;
