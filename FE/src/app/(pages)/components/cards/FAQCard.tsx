/* eslint-disable @next/next/no-img-element */
import { DEFAULT_IMAGES } from '@/constants/ImagesConstant';
import { ITinTucDto } from '@/services/tinTuc/tinTuc.service';
import { buildFileUrl } from '@/utils/file';
import formatDate from '@/utils/formatDate';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

interface FAQCardProps {
  record: ITinTucDto;
  onClick?: () => void;
}

const FAQCard: React.FC<FAQCardProps> = ({ record, onClick }) => {
  return (
    <Link
      href={`/faq/${record.slug}`}
      className="
      block
        bg-white 
        border border-primary! 
        rounded-lg 
        overflow-hidden
        shadow-[0_0_10px_rgba(255,0,0,0.1)]
        hover:shadow-[0_0_30px_rgba(255,0,0,0.5)]
        transition
        p-2 sm:p-3
        group
        cursor-pointer
      "
    >
      {/* IMAGE */}
      <div className="relative w-full aspect-video bg-black rounded-md border border-primary! overflow-hidden">
        <Image
          src={buildFileUrl(record.anhBia) || DEFAULT_IMAGES.FAQ}
          alt={record.tieuDe ?? ''}
          fill
          sizes="
            (max-width: 640px) 100vw,
            (max-width: 768px) 50vw,
            (max-width: 1024px) 33vw,
            25vw
          "
          className="
            object-cover
            transition-transform
            duration-300
            ease-out
            sm:group-hover:scale-105
          "
        />
      </div>

      <div className="mt-2 sm:mt-3">
        <div className="text-base sm:text-lg text-black leading-tight line-clamp-2 min-h-[2.5em] sm:min-h-[2.8em]">
          {record.tieuDe}
        </div>

        {/* {record.noiDung && (
          <div className="text-gray-600 text-xs sm:text-sm mt-1">
            {record.noiDung}
          </div>
        )} */}

        <div className="text-gray-500 text-xs sm:text-sm text-right mt-1">
          {formatDate(record.createdDate || null, true)}
        </div>
      </div>
    </Link>
  );
};

export default FAQCard;
