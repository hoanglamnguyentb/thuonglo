import React from 'react';

interface H2Props {
  children?: React.ReactNode;
  className?: string;
}

const H2 = ({ children, className = '' }: H2Props) => {
  return (
    <div className={`text-2xl sm:text-4xl text-center text-white font-semibold ${className}`}>
      {children}
    </div>
  );
};

export default H2;
