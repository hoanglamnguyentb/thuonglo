/* eslint-disable @next/next/no-img-element */
import GameAliasConstant from '@/constants/GameAliasConstant';
import { ITaiKhoanDto } from '@/services/taiKhoan/taiKhoan.service';
import { buildFileUrl } from '@/utils/file';
import { formatCurrencyVND } from '@/utils/format';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';
import PolygonDoubleButton from '../buttons/PolygonDoubleButton';
import { DEFAULT_IMAGES } from '@/constants/ImagesConstant';

interface AccountCardProps {
  tk: ITaiKhoanDto;
}

const AccountCard: React.FC<AccountCardProps> = ({ tk }: AccountCardProps) => {
  const router = useRouter();
  const isValorant = tk.gameCode?.toLowerCase().includes('valorant');
  const isSale = tk.giaGoc && tk.giaKhuyenMai && tk.giaKhuyenMai < tk.giaGoc;

  return (
    <div
      className="
    bg-[#0b0b0b]
    border border-primary
    rounded-lg
    overflow-hidden
    shadow-[0_0_6px_rgba(255,0,0,0.15)]
    sm:shadow-[0_0_10px_rgba(255,0,0,0.1)]
    hover:shadow-[0_0_30px_rgba(255,0,0,0.5)]
    transition
    p-2 sm:p-3
    cursor-pointer
    group
  "
      onClick={() => router.push(`/chi-tiet-acc/${tk.code}`)}
    >
      {/* IMAGE */}
      <div className="relative w-full aspect-video bg-black rounded-md border border-primary overflow-hidden">
        <Image
          src={
            buildFileUrl(tk.thumbnailUrl) ||
            (isValorant ? DEFAULT_IMAGES.ACCOUNT : DEFAULT_IMAGES.ACCOUNT_DF)
          }
          alt={`Account ${tk.code}`}
          fill
          sizes="
            (max-width: 640px) 50vw,
            (max-width: 1024px) 33vw,
            25vw
          "
          className="
            object-cover
            transition-transform
            duration-300
            ease-out
            group-hover:scale-105
          "
        />
      </div>

      {/* TITLE + SALE PRICE */}
      <div className="flex justify-between items-end mt-2">
        <div className="text-xs sm:text-sm text-white opacity-40">
          Acc {GameAliasConstant.getDisplayName(tk.gameCode!)}
        </div>

        <div className="font-semibold text-primary text-lg sm:text-2xl">
          {formatCurrencyVND(isSale ? tk.giaKhuyenMai : tk.giaGoc)}
        </div>
      </div>

      {/* CODE + OLD PRICE */}
      <div className="flex justify-between items-end mb-2">
        <div className="text-sm sm:text-xl text-white">#{tk.code}</div>

        {isSale && (
          <div className="text-sm sm:text-xl text-white opacity-30 line-through">
            {formatCurrencyVND(tk.giaGoc)}
          </div>
        )}
      </div>

      {/* BUTTONS */}
      <div className="mt-2">
        <PolygonDoubleButton
          onBuyClick={() => router.push(`/chi-tiet-acc/${tk.code}`)}
          onViewClick={() => router.push(`/chi-tiet-acc/${tk.code}`)}
        />
      </div>
    </div>
  );
};

export default AccountCard;
