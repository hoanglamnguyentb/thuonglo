/* eslint-disable @next/next/no-img-element */
import { useRouter } from 'next/navigation';

interface DanhMucHeaderProps {
  img: string;
  className?: string;
  link?: string;
}

export default function DanhMucHeader({ img, className = '', link = '' }: DanhMucHeaderProps) {
  const Wrapper: any = link ? 'a' : 'div';
  const router = useRouter();

  return (
    <Wrapper
      href={link || undefined}
      className={`w-full bg-transparent block ${className}`}
      onClick={() => router.push(link)}
    >
      <img
        src={img}
        alt="slide"
        className="w-full h-auto object-contain hover:-translate-y-2 transition-transform duration-300"
      />
    </Wrapper>
  );
}
