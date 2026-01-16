import React, { ReactNode } from 'react';

interface CustomCardProps {
  title?: React.ReactNode | null;
  children?: React.ReactNode | null;
  className?: string | null;
  classTitle?: string | null;
  icon?: ReactNode | null;
}

const CustomCard = ({
  title,
  children,
  className = '',
  classTitle = '',
  icon,
}: CustomCardProps) => {
  return (
    <>
      <div
        className={`rounded-lg overflow-hidden w-full border border-primary! mb-2 bg-black custom-card ${className}`}
      >
        {title && (
          <div className={`bg-primary p-2 px-3 text-white flex items-center ${classTitle}`}>
            <span className="uppercase text-lg">
              {icon} {title}
            </span>
          </div>
        )}
        <div className="relative bg-black p-3">{children}</div>
      </div>
    </>
  );
};

export default CustomCard;
