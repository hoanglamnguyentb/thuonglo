import React from 'react';
import { CopyFilled } from '@ant-design/icons';

interface CopyButtonProps {
  text: string;
  className?: string;
}

const CopyButton: React.FC<CopyButtonProps> = ({ text, className = '' }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
  };

  return (
    <button
      onClick={handleCopy}
      className={`text-green-400! hover:text-green-500! transition ${className}`}
      title="Copy"
      type="button"
    >
      <CopyFilled />
    </button>
  );
};

export default CopyButton;
