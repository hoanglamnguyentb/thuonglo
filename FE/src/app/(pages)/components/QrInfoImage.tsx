/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useEffect, useRef } from 'react';
import QRCodeStyling from 'qr-code-styling';

type QrSize = number | 'small' | 'default' | 'large' | 'auto';

type QrTextImageProps = {
  value: string;
  size?: QrSize;
  className?: string;
};

const sizeMap: Record<'small' | 'default' | 'large', number> = {
  small: 160,
  default: 220,
  large: 300,
};

const QrTextImage: React.FC<QrTextImageProps> = ({ value, size = 'default', className }) => {
  console.log(value);
  const qrRef = useRef<HTMLDivElement>(null);
  const qrInstance = useRef<QRCodeStyling | null>(null);

  // Resolve size
  const resolvedSize =
    size === 'auto' ? undefined : typeof size === 'number' ? size : sizeMap[size];

  useEffect(() => {
    if (!qrRef.current) return;

    // AUTO size: lấy width/height từ container
    const computeAutoSize = () => {
      if (!qrRef.current) return 0;
      const rect = qrRef.current.getBoundingClientRect();
      return Math.min(rect.width, rect.height) - 16;
    };

    const qrSize = size === 'auto' ? computeAutoSize() : resolvedSize;

    if (!qrSize || qrSize <= 0) return;

    if (!qrInstance.current) {
      qrInstance.current = new QRCodeStyling({
        width: computeAutoSize(),
        height: computeAutoSize(),
        data: value,
        image: '/img/avatar-admin-circle.png',
        qrOptions: {
          errorCorrectionLevel: 'H',
        },
        dotsOptions: {
          color: '#1f7a1f',
          type: 'rounded',
        },
        cornersSquareOptions: {
          color: '#f0b400',
          type: 'extra-rounded',
        },
        cornersDotOptions: {
          color: '#f0b400',
        },
        backgroundOptions: {
          color: '#ffffff',
        },
        imageOptions: {
          crossOrigin: 'anonymous',
          margin: 8,
        },
      });

      qrInstance.current.append(qrRef.current);
    } else {
      qrInstance.current.update({
        width: qrSize,
        height: qrSize,
        data: value,
      });
    }

    // Resize observer cho size=auto
    let resizeObserver: ResizeObserver | undefined;

    if (size === 'auto') {
      resizeObserver = new ResizeObserver(() => {
        const newSize = computeAutoSize();
        if (newSize > 0) {
          qrInstance.current?.update({
            width: newSize,
            height: newSize,
          });
        }
      });

      resizeObserver.observe(qrRef.current);
    }

    return () => {
      resizeObserver?.disconnect();
    };
  }, [value, size, resolvedSize]);

  return (
    <div
      ref={qrRef}
      className={`relative rounded-lg border border-primary p-2 w-full sm:w-[415px] shrink-0 ${className}`}
    />
  );
};

export default QrTextImage;
