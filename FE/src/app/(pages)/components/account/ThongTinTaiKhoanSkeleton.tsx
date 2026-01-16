import { Skeleton } from 'antd';
import InfoCardSkeleton from './InfoCardSkeleton';

const ThongTinTaiKhoanSkeleton = () => {
  return (
    <div className="space-y-8 text-white">
      {/* ===== THÔNG TIN CHUNG ===== */}
      <div>
        <Skeleton.Input active className="!w-48 !h-6 mb-3" />
        <Skeleton active paragraph={{ rows: 4 }} />
      </div>

      {/* ===== GRID INFO ===== */}
      <div
        className="
          grid
          grid-cols-3
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-4
          xl:grid-cols-7
          gap-4
        "
      >
        {Array.from({ length: 7 }).map((_, i) => (
          <InfoCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
};

export default ThongTinTaiKhoanSkeleton;
