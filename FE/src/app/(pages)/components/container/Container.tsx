import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

const Container: React.FC<ContainerProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`
        container mx-auto text-white  
        md:max-w-[640px]
        lg:max-w-[768px]
        xl:max-w-[1024px]
        2xl:max-w-[1280px]
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Container;
