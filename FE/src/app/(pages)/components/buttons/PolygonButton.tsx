import clsx from 'clsx';
import React, { ReactNode } from 'react';

type ButtonSize = 'normal' | 'large';

type PolygonButtonProps = {
  children: ReactNode;
  size?: ButtonSize;
  bg?: string;
  border?: string;
  shadow?: string;
  textColor?: string;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  title?: string;
};

const CLIP_PATH = {
  normal:
    'polygon(22px 0, calc(100% - 7px) 0, 100% 7px, calc(100% - 22px) 100%, 7px 100%, 0 calc(100% - 7px))',
  large:
    'polygon(72px 0, calc(100% - 22px) 0, 100% 22px, calc(100% - 72px) 100%, 22px 100%, 0 calc(100% - 22px))',
};

const INSET_CLIP_PATH = {
  normal:
    'polygon(21px 0, calc(100% - 6px) 0, 100% 6px, calc(100% - 21px) 100%, 6px 100%, 0 calc(100% - 6px))',
  large:
    'polygon(71px 0, calc(100% - 21px) 0, 100% 21px, calc(100% - 71px) 100%, 21px 100%, 0 calc(100% - 21px))',
};

const PolygonButton: React.FC<PolygonButtonProps> = ({
  children,
  size = 'normal',
  bg = 'bg-primary',
  border = 'bg-primary',
  shadow = 'bg-[#890000]',
  textColor = 'text-white',
  className = '',
  onClick,
  disabled = false,
  title,
}) => {
  const clipPath = CLIP_PATH[size];
  const insetClipPath = INSET_CLIP_PATH[size];

  return (
    <div
      role="button"
      title={title}
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      onClick={disabled ? undefined : onClick}
      onKeyDown={(e) => {
        if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick?.();
        }
      }}
      className={clsx(
        'relative overflow-visible group z-0 transition-transform duration-300 select-none inline-block text-center',
        !disabled && 'sm:hover:-translate-y-0.5',
        size === 'large' ? 'px-6 py-3 sm:pl-12 sm:pr-10 sm:py-8' : 'px-5 py-2 sm:px-6 sm:py-2',
        disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
        className
      )}
    >
      {/* Content */}
      <span className={clsx('relative z-10 text-center block', textColor)}>{children}</span>

      {/* Shadow */}
      <span
        className={clsx(
          'absolute inset-0 translate-x-px translate-y-px',
          shadow,
          !disabled &&
            'transition-all duration-300 group-hover:translate-y-0.5 group-hover:opacity-80'
        )}
        style={{ clipPath }}
      />

      {/* Glow */}
      <span
        className={clsx(
          'absolute inset-0 blur-md opacity-0',
          shadow,
          !disabled && 'transition-opacity duration-300 group-hover:opacity-40'
        )}
        style={{ clipPath }}
      />

      {/* Border */}
      <span className={clsx('absolute inset-0', border)} style={{ clipPath }} />

      {/* Inner */}
      <span
        className={clsx(
          'absolute inset-px',
          bg,
          !disabled && 'transition-all duration-300 group-hover:brightness-110'
        )}
        style={{ clipPath: insetClipPath }}
      />
    </div>
  );
};

export default PolygonButton;
