import { DropdownOption } from '@/types/general';
import { Select } from 'antd';
import React from 'react';

interface CustomSelectProps {
  placeholder?: string | null;
  onChange?: (value: string) => void;
  options?: DropdownOption[] | [];
  value?: string | null;
  defaultValue?: string | null;
  isMultiple?: boolean | null;
  mode?: 'multiple' | 'tags' | undefined;
  size?: 'large' | 'middle' | 'small';
  className?: string;
}

const CustomSelect = ({
  placeholder,
  onChange,
  options,
  value,
  defaultValue,
  isMultiple,
  mode,
  className,
  size = 'middle',
}: CustomSelectProps) => {
  return (
    <>
      <Select
        {...(isMultiple ? { mode: 'multiple' } : {})}
        showSearch
        filterOption={(input, option) =>
          (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
        }
        style={{ width: '100%' }}
        allowClear
        options={options}
        placeholder={placeholder}
        onChange={onChange}
        value={value ?? undefined}
        defaultValue={defaultValue ?? undefined}
        mode={mode}
        className={className}
        size={size}
      />
    </>
  );
};

export default CustomSelect;
