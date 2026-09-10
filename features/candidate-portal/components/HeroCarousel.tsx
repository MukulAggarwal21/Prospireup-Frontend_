'use client';

/**
 * @file HeroCarousel.tsx
 * @description Pure Image Carousel that auto-rotates every 6 seconds.
 * Supports fluid responsive aspect ratios with mobile crops, swipe gestures,
 * pause-on-hover, next/prev navigation, and touch-friendly dot indicators.
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { CarouselBannerItem } from '../types/candidate-portal.types';
import { DEFAULT_CAROUSEL_BANNERS } from '../constants/candidate-portal.constants';

interface HeroCarouselProps {
  banners?: CarouselBannerItem[];
  intervalMs?: number;
  className?: string;
  onBannerClick?: (banner: CarouselBannerItem) => void;
}

export function HeroCarousel({
  banners = DEFAULT_CAROUSEL_BANNERS,
  intervalMs = 6000,
  className = '',
  onBannerClick,
}: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const bannerCount = banners.length;

  const goToNext = useCallback(() => {
    if (bannerCount === 0) return;
    setCurrentIndex((prev) => (prev + 1) % bannerCount);
  }, [bannerCount]);

  const goToPrev = useCallback(() => {
    if (bannerCount === 0) return;
    setCurrentIndex((prev) => (prev - 1 + bannerCount) % bannerCount);
  }, [bannerCount]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // 6-second auto-rotation timer (pauses when user hovers over carousel)
  useEffect(() => {
    if (isPaused || bannerCount <= 1) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      goToNext();
    }, intervalMs);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, bannerCount, intervalMs, goToNext]);

  // Touch swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const diff = touchStartXRef.current - e.changedTouches[0].clientX;
    if (diff > 45) {
      goToNext();
    } else if (diff < -45) {
      goToPrev();
    }
    touchStartXRef.current = null;
  };

  if (bannerCount === 0) {
    return null;
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-sm sm:rounded-lg shadow-sm bg-slate-900 group select-none ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Image Banner Carousel"
      role="region"
    >
      {/* Fluid responsive container that scales naturally with viewport */}
      <div className="relative w-full aspect-[22/9] sm:aspect-[24/7] md:aspect-[28/7] min-h-[110px] sm:min-h-[135px] max-h-[220px]">
        {banners.map((banner, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={banner.id || index}
              className={`absolute inset-0 bg-slate-950 transition-opacity duration-500 ease-in-out cursor-pointer ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              onClick={() => onBannerClick?.(banner)}
            >
              {/* Mobile Banner: tailored crop for small screens (<sm) */}
              {banner.mobileImageUrl && (
                <div className="block sm:hidden relative w-full h-full">
                  <Image
                    src={banner.mobileImageUrl}
                    alt={banner.altText || `Banner ${index + 1}`}
                    fill
                    priority={index === 0}
                    unoptimized={banner.mobileImageUrl.startsWith('data:')}
                    className="object-cover object-center"
                    sizes="100vw"
                  />
                </div>
              )}

              {/* Desktop / Tablet Banner: wide crop (sm+) */}
              <div
                className={`${banner.mobileImageUrl ? 'hidden sm:block' : 'block'
                  } relative w-full h-full`}
              >
                <Image
                  src={banner.imageUrl}
                  alt={banner.altText || `Banner ${index + 1}`}
                  fill
                  priority={index === 0}
                  unoptimized={banner.imageUrl.startsWith('data:')}
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Controls: Left Arrow (compact on mobile) */}
      {bannerCount > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToPrev();
            }}
            aria-label="Previous slide"
            className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm flex items-center justify-center opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 focus:opacity-100 focus:outline-none"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            aria-label="Next slide"
            className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm flex items-center justify-center opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 focus:opacity-100 focus:outline-none"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Bottom Dot Indicators */}
          <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/35 backdrop-blur-md">
            {banners.map((_, index) => {
              const isActive = index === currentIndex;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToSlide(index);
                  }}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`transition-all duration-300 rounded-full ${isActive
                    ? 'w-4 sm:w-6 h-1.5 sm:h-2 bg-blue-500 shadow-sm'
                    : 'w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white/60 hover:bg-white'
                    }`}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
