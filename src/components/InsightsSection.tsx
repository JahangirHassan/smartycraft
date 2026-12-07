"use client";

import { useRef, useState } from "react";
import { BLOG_ARTICLES } from "@/data/smartycraftData";

interface InsightsSectionProps {
  onOpenConsultation: (topic: string) => void;
}

export default function InsightsSection({ onOpenConsultation }: InsightsSectionProps) {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeDot, setActiveDot] = useState(0);

  const handleDotClick = (idx: number) => {
    const carousel = carouselRef.current;
    const card = cardRefs.current[idx];
    if (!carousel || !card) return;

    const targetLeft =
      card.getBoundingClientRect().left -
      carousel.getBoundingClientRect().left +
      carousel.scrollLeft;

    carousel.scrollTo({
      left: targetLeft,
      behavior: "smooth",
    });
    setActiveDot(idx);
  };

  const handleScroll = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const maxScrollLeft = carousel.scrollWidth - carousel.clientWidth;
    if (maxScrollLeft > 0 && carousel.scrollLeft >= maxScrollLeft - 4) {
      setActiveDot(BLOG_ARTICLES.length - 1);
      return;
    }

    const carouselLeft = carousel.getBoundingClientRect().left;
    let closestIdx = 0;
    let minDiff = Infinity;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const diff = Math.abs(card.getBoundingClientRect().left - carouselLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });

    setActiveDot(closestIdx);
  };

  return (
    <section
      className="relative overflow-hidden bg-white py-16 text-zinc-900 sm:py-20 md:py-24"
      id="blogs"
    >
      <div className="mx-auto w-[92%] max-w-8xl sm:w-[90%] md:w-[87%]">
        <header className="mb-8 grid gap-4 sm:mb-12 sm:grid-cols-2 sm:items-start sm:gap-8">
          <h2 className="max-w-xl font-heading text-2xl font-bold leading-[1.15] tracking-tight sm:text-3xl md:text-4xl text-slate-950">
            Insights on technology,
            <br className="hidden sm:block" /> engineering, and business
          </h2>
          <p className="max-w-sm text-xs leading-relaxed text-zinc-500 sm:justify-self-end sm:text-sm">
            Explore practical perspectives on software, cloud, and AI to help you make informed
            decisions and solve business challenges
          </p>
        </header>

        <div
          ref={carouselRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 no-scrollbar sm:gap-5"
          aria-label="Blog articles"
        >
          {BLOG_ARTICLES.map((article, idx) => (
            <article
              key={article.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="w-[84%] shrink-0 snap-start sm:w-[48%] lg:w-[36%] group"
            >
              <a
                href="#blogs"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenConsultation(`Insight: ${article.title}`);
                }}
                className="relative block aspect-[1.58] overflow-hidden rounded-xl bg-zinc-100"
              >
                <img
                  alt={article.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  src={article.image}
                  onError={(e) => {
                    e.currentTarget.src = article.fallbackImage;
                  }}
                />
              </a>
              <div className="pt-3.5">
                <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-600">
                  {article.category}
                </p>
                <h3 className="mb-1.5 font-heading text-base font-bold leading-snug text-zinc-950 sm:text-lg">
                  {article.title}
                </h3>
                <p className="line-clamp-3 text-xs leading-[1.45] text-zinc-500 sm:text-[13.5px]">
                  {article.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>

        <nav
          className="mt-8 flex items-center justify-center gap-2"
          aria-label="Choose blog article"
        >
          {BLOG_ARTICLES.map((article, idx) => (
            <button
              key={article.id}
              type="button"
              onClick={() => handleDotClick(idx)}
              aria-label={`Show article ${idx + 1}: ${article.title}`}
              aria-pressed={idx === activeDot}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeDot
                  ? "w-10 bg-black"
                  : "w-5 bg-zinc-300 hover:bg-zinc-500"
              }`}
            />
          ))}
        </nav>
      </div>
    </section>
  );
}
