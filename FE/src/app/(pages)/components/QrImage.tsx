/* eslint-disable @next/next/no-img-element */
'use client';

import { PaymentInfo } from '@/configs/payment.config';
import { DownloadOutlined, EyeOutlined } from '@ant-design/icons';
import { Button, Image } from 'antd';
import React from 'react';
import { generateVietQrUrl } from '@/utils/vietQr';

type QrImageProps = {
  account: PaymentInfo;
  className?: string;
  alt?: string;
  amount?: number;
  addInfo?: string;
  typeVietQr: 'compact' | 'compact2' | 'qr_only';
  size?: number | 'small' | 'default' | 'large' | 'auto';
  avatarSrc?: string;
  showDownload?: boolean;
  downloadFileName?: string;
  preview?: boolean;
};

const sizeMap: Record<'small' | 'default' | 'large', number> = {
  small: 280,
  default: 360,
  large: 415,
};

/**
 * Load image with CORS-safe
 */
const loadImage = (src: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

const QrImage: React.FC<QrImageProps> = ({
  account,
  className,
  alt = '',
  amount,
  addInfo,
  typeVietQr,
  size = 'auto',
  avatarSrc,
  showDownload = false,
  downloadFileName = 'vietqr.png',
  preview = true,
}) => {
  const qrUrl = React.useMemo(
    () =>
      generateVietQrUrl({
        account,
        amount,
        addInfo,
        typeVietQr,
      }),
    [account, amount, addInfo, typeVietQr]
  );

  const wrapperSize = size === 'auto' ? undefined : typeof size === 'number' ? size : sizeMap[size];

  const avatarSize =
    size === 'auto'
      ? 48
      : typeof size === 'number'
        ? Math.round(size * 0.13)
        : Math.round(sizeMap[size] * 0.13);

  /**
   * Download merged QR + avatar + gradient border
   */
  const handleDownload = async () => {
    try {
      const qrImg = await loadImage(qrUrl);
      const avatarImg = avatarSrc ? await loadImage(avatarSrc) : null;

      const size = qrImg.width;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 1️⃣ Draw QR
      ctx.drawImage(qrImg, 0, 0, size, size);

      // 2️⃣ Draw gradient border + avatar
      if (avatarImg) {
        const avatarRatio = 0.13;
        const avatarSize = Math.round(size * avatarRatio);
        const borderWidth = Math.round(avatarSize * 0.15);

        const centerX = size / 2;
        const centerY = size / 2;
        const outerRadius = avatarSize / 2 + borderWidth;
        const innerRadius = avatarSize / 2;

        // Gradient border
        const gradient = ctx.createLinearGradient(
          centerX - outerRadius,
          centerY,
          centerX + outerRadius,
          centerY
        );
        gradient.addColorStop(0, '#b91c1c'); // red-700
        gradient.addColorStop(0.5, '#dc2626'); // red-600
        gradient.addColorStop(1, '#ef4444'); // red-500

        ctx.beginPath();
        ctx.arc(centerX, centerY, outerRadius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Clip avatar circle
        ctx.save();
        ctx.beginPath();
        ctx.arc(centerX, centerY, innerRadius, 0, Math.PI * 2);
        ctx.clip();

        ctx.drawImage(
          avatarImg,
          centerX - innerRadius,
          centerY - innerRadius,
          avatarSize,
          avatarSize
        );
        ctx.restore();
      }

      // 3️⃣ Export & download
      const link = document.createElement('a');
      link.download = downloadFileName;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('Download QR failed', err);
    }
  };

  return (
    <div className={`flex flex-col items-center gap-1 ${className}`}>
      <div
        style={{ width: wrapperSize, height: wrapperSize }}
        className="relative rounded-lg shrink-0"
      >
        <Image
          src={qrUrl}
          alt={alt}
          className="w-full h-auto rounded-md"
          preview={
            preview
              ? {
                  mask: (
                    <span className="flex items-center gap-1 text-white">
                      <EyeOutlined />
                      Xem trước
                    </span>
                  ),
                }
              : false
          }
        />

        {avatarSrc && (
          <div
            className="
              absolute top-1/2 left-1/2
              -translate-x-1/2 -translate-y-1/2
              p-[2px] rounded-full
              bg-linear-to-r from-red-700 via-red-600 to-red-500
            "
          >
            <img
              src={avatarSrc}
              alt="Avatar"
              style={{ width: avatarSize, height: avatarSize }}
              className="rounded-full bg-white"
            />
          </div>
        )}
      </div>

      {showDownload && (
        <Button size="small" icon={<DownloadOutlined />} onClick={handleDownload}>
          Tải ảnh
        </Button>
      )}
    </div>
  );
};

export default QrImage;
