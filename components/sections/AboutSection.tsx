'use client';

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { storyPoints } from "@/lib/about-data";
import StoryPointCard from "@/components/StoryPointCard";

gsap.registerPlugin(ScrollTrigger);

const TITLE_EMOJIS: Record<number, string> = { 0: " 🎉", 1: " 🦋" };

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const lineSpacerRef = useRef<HTMLDivElement>(null);
  const fixedLineRef = useRef<HTMLDivElement>(null);
  const [scroller, setScroller] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;
    setScroller(main);
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !scroller) return;

    const section = sectionRef.current;
    const n = storyPoints.length;

    ScrollTrigger.config({ autoRefreshEvents: "visibilitychange,DOMContentLoaded,load" });

    const trigger = ScrollTrigger.create({
      trigger: section,
      scroller,
      start: "top top",
      end: `+=${n * 100}%`,
      pin: true,
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        const activeProgress = progress * (n - 1);
        cardRefs.current.forEach((el, i) => {
          if (!el) return;
          const opacity = Math.max(0, 1 - 2 * Math.abs(activeProgress - i));
          const blur = Math.abs(activeProgress - i) > 0.5 ? 4 : 0;
          gsap.set(el, { opacity, filter: blur ? `blur(${blur}px)` : "none" });
        });
        titleRefs.current.forEach((el, i) => {
          if (!el) return;
          const opacity = Math.max(0, 1 - 2 * Math.abs(activeProgress - i));
          const blur = Math.abs(activeProgress - i) > 0.5 ? 4 : 0;
          gsap.set(el, { opacity, filter: blur ? `blur(${blur}px)` : "none" });
        });

        if (indicatorRef.current) {
          gsap.set(indicatorRef.current, { left: `${progress * 100}%` });
          const atPoint = Math.abs(activeProgress - Math.round(activeProgress)) < 0.15;
          indicatorRef.current.style.backgroundColor = atPoint ? "currentColor" : "transparent";
        }
        if (fixedLineRef.current && lineSpacerRef.current) {
          const rect = lineSpacerRef.current.getBoundingClientRect();
          fixedLineRef.current.style.top = `${rect.top}px`;
          fixedLineRef.current.style.visibility = self.isActive ? "visible" : "hidden";
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [scroller]);

  return (
    <div ref={sectionRef} className="h-screen w-full flex flex-col bg-inherit">
      <div className="flex-shrink-0 pt-8 md:pt-12 px-6 md:px-12 relative h-8">
        {storyPoints.map((point, i) => (
          <div
            key={point.id}
            ref={(el) => { titleRefs.current[i] = el; }}
            className="absolute inset-x-0 flex items-center justify-center text-center pointer-events-none"
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <span className="text-sm md:text-base font-medium">
              {point.label}{TITLE_EMOJIS[i] ?? ""}
            </span>
          </div>
        ))}
      </div>
      <div ref={lineSpacerRef} className="flex-shrink-0 mt-4 h-6" aria-hidden />
      <div
        ref={fixedLineRef}
        className="fixed left-1/2 right-0 top-0 h-6 pointer-events-none z-10"
        style={{ visibility: "hidden" }}
        aria-hidden
      >
        <div className="absolute top-2 left-0 right-0 h-0.5 bg-current opacity-30" />
        <div
          ref={indicatorRef}
          className="absolute top-0 w-3 h-3 rounded-full border-2 border-current transition-none -translate-x-1/2"
          style={{ left: "0%" }}
        />
      </div>
      <div className="flex-1 min-h-0 overflow-hidden w-full px-6 md:px-12 pb-12 mt-4 relative">
        {storyPoints.map((point, i) => (
          <div
            key={point.id}
            ref={(el) => { cardRefs.current[i] = el; }}
            className="absolute inset-0 flex items-center justify-center px-4 pointer-events-none"
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <div className="pointer-events-auto">
              <StoryPointCard point={point} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
