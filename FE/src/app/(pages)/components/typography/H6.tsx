import React from 'react';

interface H2Props {
  children?: React.ReactNode;
  className?: string;
}

const H6 = ({ children, className = '' }: H2Props) => {
  return <div className={`text-lg text-center text-white uppercase ${className}`}>{children}</div>;
};

export default H6;
