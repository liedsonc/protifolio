'use client';

import type { StoryPoint } from "@/lib/about-data";

type StoryPointCardProps = {
  point: StoryPoint;
  className?: string;
};

export default function StoryPointCard({ point, className = "" }: StoryPointCardProps) {
  return (
    <div className={`flex-shrink-0 w-full max-w-[min(90vw,28rem)] md:max-w-[420px] flex gap-6 md:gap-10 ${className}`}>
      <div className="flex-1 min-w-0">
        <p className="text-sm md:text-base font-semibold uppercase flex items-center gap-2">
          <span aria-hidden>📍</span>
          {point.location}
        </p>
        <p className="text-xs md:text-sm opacity-80 mt-1">{point.date}</p>
        <p className="mt-4 text-sm md:text-base leading-relaxed">{point.description}</p>
      </div>
      <div className="flex-shrink-0 w-32 h-32 md:w-48 md:h-48 bg-muted rounded-lg" aria-hidden />
    </div>
  );
}
