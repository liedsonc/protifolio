"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Milestone = {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  emoji: string;
  color: string; // highlight color when active
  bgColor: string; // background pill color for the label when inactive
};

const MILESTONES: Milestone[] = [
  {
    id: "internship",
    title: "First internship",
    subtitle: "Mindelo, CV",
    date: "October 10, 2021",
    emoji: "🎉",
    color: "bg-rose-500",
    bgColor: "bg-rose-500/15",
  },
  {
    id: "first-job",
    title: "First job",
    subtitle: "Praia, CV",
    date: "June 1, 2022",
    emoji: "💼",
    color: "bg-emerald-500",
    bgColor: "bg-emerald-500/15",
  },
  {
    id: "promotion",
    title: "Promotion",
    subtitle: "Remote",
    date: "March 15, 2023",
    emoji: "🚀",
    color: "bg-sky-500",
    bgColor: "bg-sky-500/15",
  },
  {
    id: "freelance",
    title: "Freelance journey",
    subtitle: "Global",
    date: "2024 — now",
    emoji: "🌍",
    color: "bg-amber-500",
    bgColor: "bg-amber-500/15",
  },
];

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Horizontal scroll handling: map vertical wheel to horizontal and compute progress/index
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      // Only hijack scrolling on the About route
      if (typeof window !== "undefined" && window.location.pathname !== "/about") return;
      // Normalize wheel delta across browsers (Firefox uses lines/pages)
      const useY = Math.abs(e.deltaY) >= Math.abs(e.deltaX);
      let delta = useY ? e.deltaY : e.deltaX;
      if (e.deltaMode === 1) delta *= 16; // lines -> pixels
      if (e.deltaMode === 2) delta *= el.clientHeight; // pages -> pixels
      if (delta !== 0) {
        e.preventDefault();
        el.scrollLeft += delta;
      }
    };

    const onScroll = () => {
      const max = Math.max(1, el.scrollWidth - el.clientWidth);
      const ratio = el.scrollLeft / max;
      // compute which panel is focused
      const panelWidth = el.clientWidth;
      const idx = Math.round(el.scrollLeft / Math.max(1, panelWidth));
      setActiveIndex(Math.min(MILESTONES.length - 1, Math.max(0, idx)));
      // update progress via CSS variable by setting state via style width later
      const progressBar = containerRef.current?.querySelector<HTMLDivElement>("[data-progress]");
      if (progressBar) {
        progressBar.style.width = `${Math.round(ratio * 100)}%`;
      }
    };

    // Attach to both the track and window to catch wheel events consistently
    el.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", onScroll, { passive: true });

    const onKey = (e: KeyboardEvent) => {
      if (typeof window !== "undefined" && window.location.pathname !== "/about") return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        el.scrollBy({ left: el.clientWidth, behavior: "smooth" });
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        el.scrollBy({ left: -el.clientWidth, behavior: "smooth" });
      }
    };
    window.addEventListener("keydown", onKey, { passive: false });
    onScroll();
    return () => {
      el.removeEventListener("wheel", onWheel as EventListener);
      window.removeEventListener("wheel", onWheel as EventListener);
      el.removeEventListener("scroll", onScroll as EventListener);
      window.removeEventListener("keydown", onKey as EventListener);
    };
  }, []);

  // progress is now set by scroll handler directly via style width
  const progressPercent = useMemo(() => {
    if (MILESTONES.length <= 1) return 0;
    return (activeIndex / (MILESTONES.length - 1)) * 100;
  }, [activeIndex]);

  return (
    <div ref={containerRef} className="h-full w-full flex flex-col items-center">
      {/* Sticky timeline header that pins while scrolling the about section */}
      <div ref={pinRef} className="sticky top-0 z-10 w-full flex justify-center pt-16 pb-8 backdrop-blur-sm">
        <div className="w-full max-w-3xl">
          <div className="relative px-6">
            {/* Titles above the line */}
            <div className="flex justify-between text-xs md:text-sm font-medium mb-2">
              {MILESTONES.map((m, i) => (
                <div key={m.id} className="flex flex-col items-center w-24 md:w-32 text-center">
                  <span
                    className={`px-2 py-1 rounded-full transition-colors ${
                      i === activeIndex ? `${m.color} text-white` : `${m.bgColor} text-foreground/70`
                    }`}
                  >
                    {m.title}
                  </span>
                </div>
              ))}
            </div>

            {/* Base line */}
            <div className="relative h-1 bg-foreground/30 rounded-full">
              {/* Progress */}
              <div
                data-progress
                className="absolute h-1 left-0 top-0 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%`, backgroundColor: "currentColor", color: "#fff" }}
              >
                {/* visually hidden, handled by currentColor */}
              </div>

              {/* Markers */}
              <div className="absolute inset-0 flex justify-between items-center">
                {MILESTONES.map((m, i) => (
                  <div key={m.id} className="relative">
                    <div
                      className={`h-3 w-3 rounded-full border border-foreground/60 bg-background transition-colors ${
                        i <= activeIndex ? "bg-foreground" : "bg-background"
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Active details below the line */}
          <div className="mt-4 text-center">
            <p className="text-sm md:text-base font-semibold tracking-wide">
              <span className="mr-1">📍</span>
              {MILESTONES[activeIndex].subtitle}
            </p>
            <p className="text-xs md:text-sm tracking-[0.35em] uppercase mt-2">
              {MILESTONES[activeIndex].date}
            </p>
          </div>
        </div>
      </div>

      {/* Horizontally scrollable panels */}
      <div className="w-full pb-24">
        <div
          ref={trackRef}
          className="w-full max-w-4xl mx-auto overflow-x-auto overflow-y-hidden snap-x snap-mandatory no-scrollbar touch-pan-x"
        >
          <div className="flex">
            {MILESTONES.map((m, i) => (
              <div
                key={m.id}
                data-index={i}
                ref={(el) => {
                  sectionsRef.current[i] = el;
                }}
                className="min-w-full min-h-[80vh] md:min-h-[90vh] snap-start flex flex-col justify-center gap-4 px-6"
              >
                <h2 className="text-2xl md:text-4xl font-extrabold">
                  {m.emoji} {m.title}
                </h2>
                <p className="text-base md:text-lg leading-relaxed text-foreground/80">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. {m.emoji} Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 🧠 Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ✨ Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p className="text-base md:text-lg leading-relaxed text-foreground/80">
                  Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. 💡 Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Pellentesque in ipsum id orci porta dapibus. 😎 Nulla porttitor accumsan tincidunt. Praesent sapien massa, convallis a pellentesque nec, egestas non nisi.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

