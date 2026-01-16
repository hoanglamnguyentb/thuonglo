/* eslint-disable @next/next/no-img-element */
import React from 'react';

interface CategorySectionHeaderProps {
  title: string;
  link?: string;
  icon?: string;
  img?: string;
  className?: string;
  linkComponent?: React.ReactNode;
}

const CategorySectionHeader: React.FC<CategorySectionHeaderProps> = ({
  title,
  link = '#',
  icon,
  img = '',
  className = '',
  linkComponent,
}) => {
  return (
    <div
      className={`
        relative
        flex items-center justify-between 
        mb-4 sm:mb-6
        h-[75px] sm:h-[85px] lg:h-[100px]
        rounded-md
        px-3 sm:px-4
        py-2 sm:py-0
        flex-wrap
        ${className}
      `}
    >
      {img && <img src={img} alt="" className="absolute left-0 top-0 h-full object-cover" />}
      <div></div>
      <div className="relative z-10 flex flex-row-reverse sm:flex-row items-center gap-2 sm:gap-3 mt-6 sm:mt-4">
        {icon && (
          <img
            src={icon}
            className="h-8 w-8 sm:h-10 sm:w-10 lg:h-14 lg:w-14 object-contain"
            alt=""
          />
        )}
        <div
          className="text-2xl
        sm:text-2xl
        lg:text-4xl
        font-bold
        text-white
        uppercase
        leading-none
        whitespace-nowrap"
        >
          {title}
        </div>
      </div>
      {linkComponent && (
        <div
          className="
        relative z-10
        flex justify-end
        mt-5
        sm:mt-2
        sm:block
        text-xs sm:text-sm lg:text-base
        w-full sm:w-auto
      "
        >
          {linkComponent}
        </div>
      )}
    </div>
  );
};

export default CategorySectionHeader;
