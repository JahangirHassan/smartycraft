"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CaseStudyKey, TESTIMONIALS } from "@/data/smartycraftData";

interface TestimonialsSectionProps {
  onSelectCaseStudy: (key: CaseStudyKey) => void;
}

export default function TestimonialsSection({
  onSelectCaseStudy,
}: TestimonialsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const maxTranslateRef = useRef(0);
  const activeIndexRef = useRef(0);

  const measureTrack = useCallback(() => {
    const track = trackRef.current;
    if (!track || !track.parentElement) return;
    const visibleWidth = track.parentElement.clientWidth;
    const totalWidth = track.scrollWidth;
    const rightPadding = window.innerWidth * 0.09;
    maxTranslateRef.current = Math.max(0, totalWidth - visibleWidth + rightPadding);
  }, []);

  const updateOnScroll = useCallback(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const rect = section.getBoundingClientRect();
    const scrollableDistance = section.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) return;

    const scrolled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
    const progress = scrolled / scrollableDistance;
    const translateX = progress * maxTranslateRef.current;

    track.style.transform = `translate3d(${-translateX.toFixed(2)}px, 0px, 0px)`;
    setProgressPercent(Number((progress * 100).toFixed(1)));
    setIsAtStart(activeIndexRef.current === 0 && progress <= 0.02);
    setIsAtEnd(
      activeIndexRef.current === TESTIMONIALS.length - 1 && progress >= 0.98
    );

    const nextIndex = Math.min(
      TESTIMONIALS.length - 1,
      Math.max(0, Math.round(progress * (TESTIMONIALS.length - 1)))
    );
    if (nextIndex !== activeIndexRef.current) {
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    }

    const viewportCenter = window.innerWidth * 0.44;
    cardRefs.current.forEach((card) => {
      if (!card) return;
      const cardRect = card.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width / 2;
      const distRatio = Math.min(
        Math.abs(cardCenter - viewportCenter) / window.innerWidth,
        1
      );
      const scale = 1 - distRatio * 0.045;
      const opacity = 1 - distRatio * 0.28;
      card.style.transform = `scale(${scale.toFixed(3)})`;
      card.style.opacity = opacity.toFixed(3);
    });
  }, []);

  useEffect(() => {
    let ticking = false;
    measureTrack();
    updateOnScroll();

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateOnScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    const onResize = () => {
      measureTrack();
      updateOnScroll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [measureTrack, updateOnScroll]);

  const scrollToTestimonial = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const clamped = Math.min(Math.max(index, 0), TESTIMONIALS.length - 1);
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const scrollableDistance = section.offsetHeight - window.innerHeight;
    const targetProgress =
      TESTIMONIALS.length > 1 ? clamped / (TESTIMONIALS.length - 1) : 0;
    const targetScrollY = sectionTop + targetProgress * scrollableDistance;

    window.scrollTo({
      top: targetScrollY,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials-section"
      className="relative bg-[#0a010a] text-white h-[380vh] sm:h-[420vh] lg:h-[460vh]"
      aria-label="Client testimonials"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden py-[5vh] sm:py-[6vh]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-blue-600/15 blur-3xl"
        />

        <header className="mx-auto flex w-[88%] max-w-8xl flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              <span className="text-white font-semibold">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(TESTIMONIALS.length).padStart(2, "0")}
              </span>
              <span className="h-px w-8 bg-white/25" />
              <span>Client Partnerships</span>
            </div>
            <h2 className="text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl md:text-5xl">
              Good work
              <br />
              Better partnerships
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-4">
            <p className="max-w-[265px] text-sm leading-relaxed text-white/75 sm:text-right">
              Tell us what you&apos;re building. We&apos;ll help define the right next step.
            </p>

            <div className="flex items-center gap-4">
              <div className="hidden md:block w-32 h-1 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full bg-sky-400 rounded-full transition-[width] duration-75"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  disabled={isAtStart}
                  onClick={() => scrollToTestimonial(activeIndex - 1)}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/25 hover:border-white hover:bg-white/10 disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  disabled={isAtEnd}
                  onClick={() => scrollToTestimonial(activeIndex + 1)}
                  aria-label="Next testimonial"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/25 hover:border-white hover:bg-white/10 disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="mt-8 sm:mt-10 w-full overflow-hidden pl-[6vw] lg:pl-[9vw]">
          <div
            ref={trackRef}
            className="testimonial-track flex gap-5 sm:gap-6 items-stretch"
            style={{ transform: "translate3d(0px, 0px, 0px)" }}
          >
            {TESTIMONIALS.map((item, idx) => (
              <article
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="testimonial-card w-[86vw] sm:w-[68vw] md:w-[56vw] lg:w-[46vw] max-w-[740px] h-[clamp(330px,48vh,430px)] shrink-0 flex flex-col rounded-2xl bg-white p-4 text-zinc-900 sm:p-5 shadow-2xl"
              >
                <div className="flex min-h-0 flex-1 gap-4 sm:gap-5">
                  <div className="flex min-w-0 flex-1 flex-col justify-between px-2 py-1 sm:px-3 sm:py-2">
                    <div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mb-2 h-6 w-6 fill-current text-blue-600 sm:h-8 sm:w-8"
                      >
                        <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                        <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                      </svg>
                      <p className="text-base sm:text-xl lg:text-[22px] font-medium leading-[1.28] tracking-tight">
                        {item.quote}
                      </p>
                    </div>
                    <div className="mt-3">
                      <a
                        href="#projects"
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectCaseStudy(item.caseStudyKey);
                        }}
                        className="text-sm font-bold text-slate-950 hover:underline"
                      >
                        {item.author}
                      </a>
                      <p className="mt-0.5 text-xs text-zinc-500">{item.role}</p>
                    </div>
                  </div>
                  <div className="relative w-[36%] shrink-0 overflow-hidden rounded-xl sm:w-[40%]">
                    <img
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale"
                      src={item.image}
                      onError={(e) => {
                        e.currentTarget.src = item.fallbackImage;
                      }}
                    />
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 border-t border-zinc-100 px-1 pt-3 sm:mt-4 sm:px-0">
                  <div className="flex min-w-0 flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="truncate rounded-full border border-zinc-200 px-3 py-1 text-[10px] font-medium text-zinc-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-6 sm:mt-8 flex w-[88%] max-w-8xl items-center justify-between">
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Select testimonial"
          >
            {TESTIMONIALS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => scrollToTestimonial(idx)}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "w-9 bg-white"
                      : "w-4 bg-white/30 hover:bg-white/60"
                  }`}
                />
              );
            })}
          </div>
          <p className="hidden sm:flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-white/50">
            <span>Scroll to explore</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </p>
        </div>
      </div>
    </section>
  );
}