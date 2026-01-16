/* eslint-disable @next/next/no-img-element */
import { FeatureItem } from '@/configs/features.config';
import Link from 'next/link';

interface FeatureCardProps {
  record: FeatureItem;
}

const hexClip = 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)';

const FeatureCard = ({ record }: FeatureCardProps) => {
  const Wrapper = record.external ? 'a' : Link;
  const wrapperProps = record.external
    ? {
        href: record.link,
        target: '_blank',
        rel: 'noopener noreferrer',
      }
    : {
        href: record.link,
      };
  return (
    <Wrapper {...wrapperProps} className="relative flex justify-center pt-16 group">
      {/* ICON */}
      <div className="absolute top-4 z-10 transition-transform duration-300 group-hover:scale-105">
        <img
          src={record.icon}
          alt={record.title}
          loading="lazy"
          className="w-[128px] sm:w-[168px] transition-transform duration-300"
        />
      </div>

      {/* HEX BORDER */}
      <div
        className="relative w-[190px] sm:w-[250px] h-[210px] sm:h-[280px] flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105"
        style={{ clipPath: hexClip, background: '#ff0000' }}
      >
        {/* HEX INNER */}
        <div
          className="w-[188px] sm:w-[248px] h-52 sm:h-[278px] text-center bg-black transition-colors duration-300"
          style={{ clipPath: hexClip }}
        >
          <div className="h-full flex items-center justify-center flex-col mt-6 sm:mt-8">
            <div className="text-red-600 font-semibold text-lg sm:text-2xl mb-0 sm:mb-2 transition-colors duration-300 group-hover:text-[#F7FF1D]">
              {record.title}
            </div>
            <div className="text-white leading-6 text-sm sm:text-base transition-colors duration-300 group-hover:text-gray-200">
              {record.description}
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default FeatureCard;
