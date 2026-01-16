import { Button } from 'antd';
import React from 'react';

interface DefaultButtonProps {
  children?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
}

const DefaultButton = ({ children, className, disabled, onClick }: DefaultButtonProps) => {
  return (
    <Button variant="solid" color="primary" className={`${className}`} onClick={onClick}>
      {children}
    </Button>
  );
};

export default DefaultButton;
