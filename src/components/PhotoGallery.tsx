"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ShelterluvPhoto } from "@/lib/types";

const SWIPE_THRESHOLD_PX = 40;

export function PhotoGallery({
  photos,
  name,
}: {
  photos: ShelterluvPhoto[];
  name: string;
}) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const current = photos[index] ?? null;

  const goPrev = () =>
    setIndex((i) => (i - 1 + photos.length) % photos.length);
  const goNext = () => setIndex((i) => (i + 1) % photos.length);

  const onTouchStart = (e: React.TouchEvent) => {
    if (photos.length < 2) return;
    const t = e.changedTouches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (photos.length < 2 || !touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    touchStart.current = null;

    // Prefer vertical scroll when the gesture is mostly up/down
    if (Math.abs(dx) < SWIPE_THRESHOLD_PX || Math.abs(dx) < Math.abs(dy)) {
      return;
    }

    if (dx < 0) goNext();
    else goPrev();
  };

  if (!current) {
    return (
      <div className="flex aspect-[4/5] w-full min-w-0 items-center justify-center rounded-3xl bg-mist text-sand">
        No photos yet
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 max-w-full space-y-3">
      <div
        className="relative flex aspect-[4/5] w-full touch-pan-y items-center justify-center overflow-hidden rounded-3xl bg-mist sm:aspect-[5/6]"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <Image
          src={current.url}
          alt={`${name} photo ${index + 1} of ${photos.length}`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="pointer-events-none object-contain"
          draggable={false}
        />
        {photos.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={goPrev}
              className="absolute top-1/2 left-3 z-10 -translate-y-1/2 rounded-full bg-foam/90 px-3 py-2 text-sm font-semibold text-teal shadow"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={goNext}
              className="absolute top-1/2 right-3 z-10 -translate-y-1/2 rounded-full bg-foam/90 px-3 py-2 text-sm font-semibold text-teal shadow"
            >
              →
            </button>
            <p className="absolute right-3 bottom-3 z-10 rounded-full bg-teal/80 px-2.5 py-1 text-xs text-foam">
              {index + 1} / {photos.length}
            </p>
          </>
        )}
      </div>
      {photos.length > 1 && (
        <ul className="flex max-w-full gap-2 overflow-x-auto pb-1">
          {photos.map((photo, i) => (
            <li key={photo.id} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                className={`relative h-16 w-16 overflow-hidden rounded-xl ring-2 transition ${
                  i === index ? "ring-mint" : "ring-transparent opacity-80"
                }`}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
              >
                <Image
                  src={photo.url}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
