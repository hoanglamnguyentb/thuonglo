import React from 'react';

interface H2Props {
  children?: React.ReactNode;
  className?: string;
}

const H5 = ({ children, className = '' }: H2Props) => {
  return (
    <div className={`text-xl sm:text-2xl text-center text-white uppercase ${className}`}>
      {children}
    </div>
  );
};

export default H5;
