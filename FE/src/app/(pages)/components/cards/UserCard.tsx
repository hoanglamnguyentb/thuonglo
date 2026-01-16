/* eslint-disable @next/next/no-img-element */
import { FacebookFilled } from '@ant-design/icons';

interface UserCardProps {
  name: string;
  uid: string;
  link: string;
  img?: string;
  className?: string;
}

const UserCard = ({ name, uid, link, img, className }: UserCardProps) => {
  return (
    <div
      className={`
    relative z-10
    border rounded-xl
    p-3 sm:p-4
    w-[285px] sm:w-[325px]
    bg-black border-primary
    ${className}
  `}
    >
      <div className="flex items-center gap-3 mb-3">
        <img
          src={img ?? '/img/avatar.png'}
          alt={uid}
          className="w-[45px] h-[45px] rounded-full ring-1 ring-primary shrink-0 object-cover"
        />
        <div>
          <div className="text-white font-semibold text-lg sm:text-xl">{name}</div>
          <div className="text-sm text-gray-400">UID: {uid}</div>
        </div>
      </div>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-red-600 hover:bg-red-700 transition text-white text-sm text-center py-2 rounded-lg"
      >
        <FacebookFilled /> Xem trang cá nhân facebook
      </a>
    </div>
  );
};

export default UserCard;
