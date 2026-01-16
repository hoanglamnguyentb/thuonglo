import Link from 'next/link';
import React, { ReactNode } from 'react';
interface DashboardCardProps {
  icon?: ReactNode;
  bgColor?: string;
  value?: string | number;
  label?: string;
  link?: string;
  onClick?: () => void;
}

const DashboardCard: React.FC<DashboardCardProps> = ({
  icon,
  bgColor,
  value,
  label,
  link,
  onClick,
}) => {
  return (
    <Link
      href={link || '#'}
      className={`relative rounded-lg p-4 text-white! overflow-hidden 
    transition-all duration-300 ease-in-out hover:shadow-lg hover:rounded-lg`}
      style={{ backgroundColor: bgColor }}
      onClick={onClick}
    >
      <div className="text-3xl font-bold transition-transform duration-300 ease-in-out group-hover:scale-105">
        {value}
      </div>

      <div className="text-sm uppercase mt-1">{label}</div>

      {icon && (
        <div
          className="absolute -right-10 top-1/2 opacity-20 text-8xl -translate-y-1/2 
      transition-transform duration-300 ease-in-out group-hover:translate-x-[-10px]"
        >
          {icon}
        </div>
      )}
    </Link>
  );
};
export default DashboardCard;
