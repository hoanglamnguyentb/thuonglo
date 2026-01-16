import { DownOutlined, SmileOutlined } from '@ant-design/icons';
import { Dropdown, MenuProps, Space } from 'antd';
import React, { useState } from 'react';

export const PRICE_OPTIONS = [
  { key: 'all', label: 'Tất cả', min: undefined, max: undefined },
  { key: '1', label: 'Dưới 1 triệu', min: 0, max: 1_000_000 },
  { key: '2', label: '1 Triệu - 3 Triệu', min: 1_000_000, max: 3_000_000 },
  { key: '3', label: '3 Triệu - 5 Triệu', min: 3_000_000, max: 5_000_000 },
  { key: '4', label: 'Trên 5 Triệu', min: 5_000_000, max: undefined },
];

interface ButtonLoginProps {
  text?: string;
  onChange?: (min?: number, max?: number) => void;
}

const ButtonChonDanhMuc: React.FC<ButtonLoginProps> = ({ text = 'Chọn mức giá', onChange }) => {
  const [selectedKey, setSelectedKey] = React.useState<string>('all');

  const selectedOption = React.useMemo(
    () => PRICE_OPTIONS.find((p) => p.key === selectedKey),
    [selectedKey]
  );

  const items: MenuProps['items'] = PRICE_OPTIONS.map((p) => ({
    key: p.key,
    label: p.label,
    onClick: () => {
      setSelectedKey(p.key);
      onChange?.(p.min, p.max);
    },
  }));

  return (
    <button
      className="
        relative
        inline-flex
        items-center
        justify-center
        px-6 py-2
        sm:px-10 sm:py-2
        font-bold
        uppercase
        leading-none
        text-white
        transition
        bg-[#890000E8]
        [clip-path:polygon(0%_80%,6%_100%,88%_100%,100%_20%,94%_0%,12%_0%)]
        hover:bg-[#890000E8]
        before:content-['']
        before:absolute
        before:inset-0
        before:bg-[#CD0000]
        before:[clip-path:polygon(0%_80%,6%_100%,88%_100%,100%_20%,94%_0%,12%_0%)]
        before:-translate-x-0.5
        before:-translate-y-0.5
      "
    >
      <span className="relative -translate-x-0.5 -translate-y-0.5">
        <Dropdown
          menu={{
            items,
            selectedKeys: [selectedKey],
          }}
          placement="bottomRight"
          trigger={['click']}
          overlayClassName="price-dropdown"
        >
          <a onClick={(e) => e.preventDefault()}>
            <Space>
              {selectedKey === 'all' ? text : selectedOption?.label}
              <DownOutlined className="text-sm sm:text-xs" />
            </Space>
          </a>
        </Dropdown>
      </span>
    </button>
  );
};

export default ButtonChonDanhMuc;
