import { ITaiKhoanDto } from '@/services/taiKhoan/taiKhoan.service';
import {
  AimOutlined,
  DollarCircleOutlined,
  FlagOutlined,
  GlobalOutlined,
  IdcardOutlined,
  InfoCircleOutlined,
  RiseOutlined,
  ScissorOutlined,
  TrophyOutlined,
} from '@ant-design/icons';

export const ThongTinTaiKhoan = ({ taiKhoan }: { taiKhoan?: ITaiKhoanDto }) => {
  if (!taiKhoan) return null;

  return (
    <div className="space-y-8 text-white">
      {/* ===== THÔNG TIN CHUNG ===== */}
      {taiKhoan?.moTa && (
        <>
          <div className="text-lg font-semibold mb-2">
            <InfoCircleOutlined /> Thông tin chung
          </div>
          <div className="text-white" dangerouslySetInnerHTML={{ __html: taiKhoan.moTa }} />
        </>
      )}

      {/* ===== VALORANT ===== */}
      {taiKhoan.gameCode?.includes('VALORANT') && (
        <>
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
            <InfoCard
              className="flex-1"
              icon={<ScissorOutlined />}
              label="Skin Dao"
              value={taiKhoan.skinDao}
            />
            <InfoCard
              className="flex-1"
              icon={<AimOutlined />}
              label="Skin Súng"
              value={taiKhoan.skinSung}
            />
            <InfoCard
              className="flex-1"
              icon={<GlobalOutlined />}
              label="Khu vực"
              value={taiKhoan.khuVuc}
            />
            <InfoCard
              className="flex-1"
              icon={<TrophyOutlined />}
              label="Rank"
              value={taiKhoan.rank}
            />
            <InfoCard
              className="flex-1"
              icon={<RiseOutlined />}
              label="Level"
              value={taiKhoan.level}
            />
            <InfoCard
              className="flex-1"
              icon={<DollarCircleOutlined />}
              label="VP"
              value={taiKhoan.vp}
            />
            <InfoCard
              className="flex-1"
              icon={<IdcardOutlined />}
              label="Battle Pass"
              value={taiKhoan.battlePass}
            />
          </div>
        </>
      )}

      {/* ===== DELTA FORCE ===== */}
      {taiKhoan.gameCode?.includes('DELTA_FORCE') && (
        <>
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
            <InfoCard
              className="flex-1"
              icon={<ScissorOutlined />}
              label="Skin Dao"
              value={taiKhoan.skinDao}
            />
            <InfoCard
              className="flex-1"
              icon={<AimOutlined />}
              label="Skin Súng"
              value={taiKhoan.skinSung}
            />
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
