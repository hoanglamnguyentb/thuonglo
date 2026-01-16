import { Skeleton } from 'antd';

const AccountDetailSkeleton = () => {
  return (
    <div className="relative border border-red-500! rounded-lg h-full overflow-hidden bg-linear-to-b from-[#2B0000] to-[#840000] p-11">
      <div className="space-y-4">
        <Skeleton.Input active size="small" className="w-1/2" />
        <Skeleton.Input active size="small" className="w-2/3" />
        <Skeleton.Input active size="default" className="w-full" />
        <Skeleton.Input active size="large" className="w-full" />

        <div className="space-y-3 mt-6">
          <Skeleton.Button active block size="large" />
          <div className="grid grid-cols-2 gap-3">
            <Skeleton.Button active block />
            <Skeleton.Button active block />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountDetailSkeleton;
