import React from 'react';
import { Skeleton } from 'antd';

const FAQCardSkeleton: React.FC = () => {
  return (
    <div
      className="
        bg-white
        border border-primary!
        rounded-lg
        overflow-hidden
        shadow-[0_0_10px_rgba(255,0,0,0.1)]
        p-2
        animate-pulse
      "
    >
      {/* IMAGE */}
      <div className="w-full bg-black rounded-md border border-primary! overflow-hidden">
        <Skeleton.Image active className="!w-full !h-[118px] !rounded-none" />
      </div>

      {/* CONTENT */}
      <div className="mt-3 space-y-2">
        {/* TITLE */}
        <Skeleton.Input active size="default" className="!w-full" />

        {/* CATEGORY */}
        <Skeleton.Input active size="small" className="!w-[60%]" />

        {/* DATE */}
        <div className="flex justify-end">
          <Skeleton.Input active size="small" className="!w-[40%]" />
        </div>
      </div>
    </div>
  );
};

export default FAQCardSkeleton;
