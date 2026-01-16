/* eslint-disable @next/next/no-img-element */
'use client';

import { FacebookSupport } from '@/configs/facebook.config';
import {
  CheckCircleFilled,
  ExportOutlined,
  InfoCircleFilled,
  UserOutlined,
} from '@ant-design/icons';
import { Space } from 'antd';
import { useRouter } from 'next/navigation';
import PolygonButton from '../buttons/PolygonButton';

interface Props {
  record: FacebookSupport;
}

const FacebookSupportCard = ({ record }: Props) => {
  const router = useRouter();
  return (
    <PolygonButton bg="bg-black" size="large">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
        {/* avatar + info */}
        <div className="flex items-center gap-4">
          <img
            src={record.avatar}
            className="w-14 h-14 shrink-0 rounded-full ring-1 ring-primary object-cover"
            alt=""
          />

          <div className="flex-1 text-white text-left">
            <div className="font-semibold text-base sm:text-xl">
              <Space>
                {record.name}
                <CheckCircleFilled className="text-blue-500!" />
              </Space>
            </div>

            <div className="text-gray-500 text-base sm:text-sm">
              <InfoCircleFilled /> UID: {record.uid}
            </div>

            <div>
              <UserOutlined className="text-gray-500!" />
              <span className="text-primary text-base sm:text-sm">{record.username}</span>
            </div>
          </div>
        </div>

        {/* Button */}
        <PolygonButton
          className="w-[85%] sm:w-auto"
          onClick={() => window.open(record.link, '_blank', 'noopener,noreferrer')}
        >
          Truy cập link <ExportOutlined />
        </PolygonButton>
      </div>
    </PolygonButton>
  );
};

export default FacebookSupportCard;
