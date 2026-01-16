import { Skeleton } from 'antd';

const InfoCardSkeleton = ({ className }: { className?: string }) => {
  return (
    <div
      className={`border border-red-500/40 p-3 rounded-lg flex flex-col items-center justify-center bg-black/40 ${className}`}
    >
      <Skeleton.Avatar active size={32} shape="circle" />
      <Skeleton.Input active size="small" className="!w-16 !h-3 mt-2" />
      <Skeleton.Input active size="small" className="!w-10 !h-4 mt-1" />
    </div>
  );
};

export default InfoCardSkeleton;
