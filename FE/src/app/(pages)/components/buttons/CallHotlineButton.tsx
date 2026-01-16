import Image from 'next/image';
import { CONTACT_BUTTONS } from '@/configs/contact.config';

const CallHotlineButton = () => {
  return (
    <div className="hidden md:flex fixed right-8 bottom-8 z-50 flex-col gap-2 items-end">
      {CONTACT_BUTTONS.map((item, index) => {
        const isFirst = index === 0;

        return (
          <a
            key={item.id}
            title={item.title}
            href={item.href}
            target="_blank"
            className={`
          group
          rounded-full
          shadow-lg
          transition-all
          duration-500
          ease-in-out
          w-[50px]
          h-[50px]
          flex
          justify-center
          items-center
          ${isFirst ? 'btn-frame' : ''}
        `}
            style={{ backgroundColor: item.bgColor }}
          >
            {isFirst && (
              <>
                <div className="animated infinite zoomIn kenit-alo-circle"></div>
                <div className="animated infinite pulse kenit-alo-circle-fill"></div>
              </>
            )}

            <Image
              src={item.icon}
              alt={item.title}
              width={30}
              height={30}
              className="group-hover:animate-[shake_0.5s_ease-in-out_infinite]"
            />
          </a>
        );
      })}
    </div>
  );
};

export default CallHotlineButton;
