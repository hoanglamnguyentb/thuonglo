'use client';

import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Swiper as SwiperType } from 'swiper';

import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';

import 'swiper/css';
import 'swiper/css/navigation';
import 'yet-another-react-lightbox/styles.css';

import {
  CloseOutlined,
  LeftOutlined,
  RightOutlined,
  PlusOutlined,
  MinusOutlined,
  ExpandOutlined,
  ZoomInOutlined,
  ZoomOutOutlined,
} from '@ant-design/icons';

interface SlideWrapperProps {
  images: string[];
}

export default function SlideWrapper({ images }: SlideWrapperProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  // zoom controller ref
  const zoomRef = useRef<any | null>(null);

  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  if (!images?.length) return null;

  const total = images.length;

  /* ================= HANDLERS (LIGHTBOX) ================= */

  const handlePrev = () => {
    setIndex((prev) => {
      const nextIndex = (prev - 1 + total) % total;
      swiperRef.current?.slideToLoop(nextIndex);
      return nextIndex;
    });
  };

  const handleNext = () => {
    setIndex((prev) => {
      const nextIndex = (prev + 1) % total;
      swiperRef.current?.slideToLoop(nextIndex);
      return nextIndex;
    });
  };

  return (
    <>
      {/* ================= NORMAL SLIDER ================= */}
      <div className="relative group w-full aspect-video overflow-hidden rounded-lg border border-red-600">
        <Swiper
          modules={[Navigation]}
          loop
          onSwiper={(s) => (swiperRef.current = s)}
          onSlideChange={(s) => setIndex(s.realIndex)}
          onBeforeInit={(swiper) => {
            // @ts-expect-error
            swiper.params.navigation.prevEl = prevRef.current;
            // @ts-expect-error
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          className="w-full h-full"
        >
          {images.map((src, i) => (
            <SwiperSlide key={i}>
              <img
                src={src}
                alt={`slide-${i}`}
                className="w-full h-full object-cover cursor-pointer select-none"
                onClick={() => {
                  setIndex(i);
                  setOpen(true);
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* ===== COUNTER ===== */}
        <div className="absolute bottom-3 right-3 z-10">
          <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur text-white text-xs font-medium">
            {index + 1}/{total}
          </span>
        </div>

        {/* ===== PREV ===== */}
        <button
          ref={prevRef}
          className="
            gallery-prev
            absolute left-3 top-1/2 -translate-y-1/2 z-10
            w-9 h-9 rounded-full
            bg-black/40 backdrop-blur
            text-white font-light
            flex items-center justify-center
            transition-all duration-200
            hover:bg-black/70 hover:scale-105
            active:scale-95
            shadow-lg
            opacity-100 md:opacity-0 md:group-hover:opacity-100
          "
        >
          <LeftOutlined />
        </button>

        {/* ===== NEXT ===== */}
        <button
          ref={nextRef}
          className="
            gallery-next
            absolute right-3 top-1/2 -translate-y-1/2 z-10
            w-9 h-9 rounded-full
            bg-black/40 backdrop-blur
            text-white font-light
            flex items-center justify-center
            transition-all duration-200
            hover:bg-black/70 hover:scale-105
            active:scale-95
            shadow-lg
            opacity-100 md:opacity-0 md:group-hover:opacity-100
          "
        >
          <RightOutlined />
        </button>
      </div>

      {/* ================= LIGHTBOX PREVIEW ================= */}
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={images.map((src) => ({ src }))}
        plugins={[Zoom]}
        zoom={{
          ref: zoomRef, // <<< quan trọng: cho phép điều khiển zoom bằng nút custom
          maxZoomPixelRatio: 3,
          zoomInMultiplier: 1.2,
          doubleTapDelay: 300,
          doubleClickDelay: 300,
        }}
        on={{
          view: ({ index }) => {
            setIndex(index);
            swiperRef.current?.slideToLoop(index);
          },
        }}
        render={{
          buttonPrev: () => <LightboxNav direction="prev" onClick={handlePrev} />,
          buttonNext: () => <LightboxNav direction="next" onClick={handleNext} />,
          buttonClose: () => <LightboxClose onClose={() => setOpen(false)} />,

          // ======= THÊM NÚT ZOOM Ở ĐÂY =======
          buttonZoom: () => (
            <LightboxZoomControls
              onZoomIn={() => zoomRef.current?.zoomIn()}
              onZoomOut={() => zoomRef.current?.zoomOut()}
              onReset={() => zoomRef.current?.changeZoom(1, true, 0, 0)}
            />
          ),

          slideFooter: () => (
            <div className="fixed inset-x-0 bottom-6 z-[10000] flex justify-center pointer-events-none">
              <span className="px-3 py-1 rounded-full bg-primary/50 backdrop-blur text-white text-sm font-medium">
                {index + 1}/{total}
              </span>
            </div>
          ),
        }}
      />
    </>
  );
}

/* ================= LIGHTBOX CONTROLS ================= */

function LightboxNav({ direction, onClick }: { direction: 'prev' | 'next'; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`
        fixed top-1/2 -translate-y-1/2 z-[9999]
        ${direction === 'prev' ? 'left-4' : 'right-4'}
        w-9 h-9 rounded-full
        bg-primary/30 backdrop-blur
        text-white!
        flex items-center justify-center
        transition-all duration-200
        hover:bg-primary/50 hover:scale-105
        active:scale-95
      `}
    >
      {direction === 'prev' ? <LeftOutlined /> : <RightOutlined />}
    </button>
  );
}

function LightboxClose({ onClose }: { onClose: () => void }) {
  return (
    <button
      onClick={onClose}
      className="
        fixed top-4 right-4 z-[9999]
        w-9 h-9 rounded-full
        bg-primary/30 backdrop-blur
        text-white!
        flex items-center justify-center
        transition hover:bg-primary/50
        active:scale-95
      "
    >
      <CloseOutlined />
    </button>
  );
}

/**
 * Zoom controls: + / - / reset
 * UI giống nút close/prev/next
 */
function LightboxZoomControls({
  onZoomIn,
  onZoomOut,
  onReset,
}: {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
}) {
  return (
    <div className="fixed top-4 right-16 z-[9999] flex items-center gap-2">
      <button
        onClick={onZoomIn}
        className="
          w-9 h-9 rounded-full
          bg-primary/30 backdrop-blur
          text-white!
          flex items-center justify-center
          transition hover:bg-primary/50
          active:scale-95
        "
        title="Zoom in"
      >
        <ZoomInOutlined />
      </button>

      <button
        onClick={onZoomOut}
        className="
          w-9 h-9 rounded-full
          bg-primary/30 backdrop-blur
          text-white!
          flex items-center justify-center
          transition hover:bg-primary/50
          active:scale-95
        "
        title="Zoom out"
      >
        <ZoomOutOutlined />
      </button>

      <button
        onClick={onReset}
        className="
          w-9 h-9 rounded-full
          bg-primary/30 backdrop-blur
          text-white!
          flex items-center justify-center
          transition hover:bg-primary/50
          active:scale-95
        "
        title="Reset zoom"
      >
        <ExpandOutlined />
      </button>
    </div>
  );
}
