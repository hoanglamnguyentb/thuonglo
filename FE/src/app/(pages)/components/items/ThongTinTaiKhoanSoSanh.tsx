import { DEFAULT_IMAGES } from '@/constants/ImagesConstant';
import { ITaiKhoanDto } from '@/services/taiKhoan/taiKhoan.service';
import { buildFileUrl } from '@/utils/file';
import {
  AimOutlined,
  DollarCircleOutlined,
  EyeOutlined,
  FlagOutlined,
  GlobalOutlined,
  IdcardOutlined,
  RiseOutlined,
  ScissorOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { Image } from 'antd';
import Link from 'next/link';

export const ThongTinTaiKhoanSoSanh = ({ taiKhoan }: { taiKhoan?: ITaiKhoanDto }) => {
  if (!taiKhoan) return null;

  return (
    <div className="space-y-8 text-white">
      {/* Header */}
      <div className="text-center text-white mb-6">
        <div className="text-sm opacity-70">Account {taiKhoan.gameCode}</div>
        <Link
          href={`/chi-tiet-acc/${taiKhoan.code}`}
          className="text-lg sm:text-xl font-semibold cursor-pointer hover:underline"
        >
          Account {taiKhoan.code}
        </Link>
        <div className="mb-2">
          <span className="text-[#F7FF1D]  font-semibold text-2xl">
            {taiKhoan.giaKhuyenMai?.toLocaleString()}đ
          </span>{' '}
          <span className=" text-white opacity-30 line-through">
            {taiKhoan.giaGoc?.toLocaleString()}đ
          </span>
        </div>
        <div>
          <div className="relative w-full aspect-video bg-black rounded-md border border-primary overflow-hidden">
            <Image
              src={buildFileUrl(taiKhoan.thumbnailUrl) || DEFAULT_IMAGES.ACCOUNT}
              alt={`Account ${taiKhoan.code}`}
              preview={{
                mask: (
                  <span className="flex items-center gap-1 text-white">
                    <EyeOutlined />
                    Xem trước
                  </span>
                ),
              }}
              className="w-full h-full object-cover
              transition-transform
                      duration-300
                      ease-out
                      group-hover:scale-105"
            />
          </div>
        </div>
      </div>
      {/* ===== VALORANT ===== */}
      {taiKhoan.gameCode?.includes('VALORANT') && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <InfoCard icon={<ScissorOutlined />} label="Skin Dao" value={taiKhoan.skinDao} />
            <InfoCard icon={<AimOutlined />} label="Skin Súng" value={taiKhoan.skinSung} />
            <InfoCard icon={<GlobalOutlined />} label="Khu vực" value={taiKhoan.khuVuc} />
            <InfoCard icon={<TrophyOutlined />} label="Rank" value={taiKhoan.rank} />
            <InfoCard icon={<RiseOutlined />} label="Level" value={taiKhoan.level} />
            <InfoCard icon={<DollarCircleOutlined />} label="VP" value={taiKhoan.vp} />
            <InfoCard icon={<IdcardOutlined />} label="Battle Pass" value={taiKhoan.battlePass} />
          </div>
        </>
      )}

      {/* ===== DELTA FORCE ===== */}
      {taiKhoan.gameCode?.includes('DELTA_FORCE') && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <InfoCard icon={<ScissorOutlined />} label="Skin Dao" value={taiKhoan.skinDao} />
            <InfoCard icon={<AimOutlined />} label="Skin Súng" value={taiKhoan.skinSung} />
            <InfoCard
              icon={<FlagOutlined />}
              label="Level Chiến Dịch"
              value={taiKhoan.levelChienDich}
            />
            <InfoCard
              icon={<TrophyOutlined />}
              label="Level Chiến Trường"
              value={taiKhoan.levelChienTruong}
            />
          </div>
        </>
      )}
    </div>
  );
};

const InfoCard = ({
  icon,
  label,
  value,
  className,
}: {
  icon: React.ReactNode;
  label: string;
  value?: React.ReactNode;
  className?: string;
}) => {
  if (!value) return null;

  return (
    <div
      className={`border border-red-500/40 p-3 rounded-lg flex flex-col items-center justify-center text-center bg-black/40 ${className}`}
    >
      <div className="text-2xl text-red-400 mb-1">{icon}</div>
      <div className="text-xs text-gray-300 uppercase">{label}</div>
      <div className="text-lg font-semibold text-white">{value}</div>
    </div>
  );
};
