import React from 'react';
import { Skeleton } from 'antd';

const AccountCardSkeleton: React.FC = () => {
  return (
    <div
      className="
        bg-[#0b0b0b]
        border border-primary!
        rounded-lg
        overflow-hidden
        shadow-[0_0_10px_rgba(255,0,0,0.1)]
        p-3
        animate-pulse
      "
    >
      {/* IMAGE SKELETON */}
      <div className="w-full bg-black rounded-md border border-primary! overflow-hidden">
        <Skeleton.Image active className="!w-full !h-[118px] !rounded-none" />
      </div>

      {/* TITLE + PRICE */}
      <div className="flex justify-between items-end">
        <Skeleton.Input active size="small" className="!w-[60px]" />
        <Skeleton.Input active size="default" className="!w-[100px]" />
      </div>

      {/* CODE + OLD PRICE */}
      <div className="flex justify-between items-end">
        <Skeleton.Input active size="default" className="!w-[90px]" />
        <Skeleton.Input active size="default" className="!w-[80px]" />
      </div>

      {/* BUTTONS */}
      <div className="flex gap-2">
        <Skeleton.Button active block className="!h-[44px]" />
        <Skeleton.Button active block className="!h-[44px]" />
      </div>
    </div>
  );
};

export default AccountCardSkeleton;
