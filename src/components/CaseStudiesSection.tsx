"use client";

import { CASE_STUDIES, CaseStudyItem, CaseStudyKey } from "@/data/smartycraftData";

interface CaseStudiesSectionProps {
  onSelectCaseStudy: (key: CaseStudyKey) => void;
}

function CaseStudyCard({
  item,
  onSelect,
}: {
  item: CaseStudyItem;
  onSelect: (key: CaseStudyKey) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item.key)}
      className={`group relative w-full ${item.heightClass} rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 block text-left cursor-pointer`}
    >
      <div className="absolute top-4 left-4 sm:top-5 sm:left-5 z-20 flex items-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-md shadow-lg border text-xs sm:text-sm font-bold tracking-wider uppercase bg-slate-950/85 border-white/30 text-white">
          <span className={`w-1.5 h-1.5 rounded-full ${item.dotColor} shrink-0`} />
          <span className="truncate max-w-44">{item.title}</span>
        </span>
      </div>
      <div className="relative w-full h-full bg-slate-900">
        <img
          alt={`${item.title} ${item.category}`}
          loading="lazy"
          className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
          src={item.image}
          onError={(e) => {
            e.currentTarget.src = item.fallbackImage;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
        <div
          className={`absolute ${
            item.showCategoryTop ? "bottom-5" : "bottom-4"
          } left-5 right-5 z-10 text-white`}
        >
          {item.showCategoryTop && (
            <p className="text-xs font-mono uppercase tracking-wider text-sky-300 mb-1">
              {item.category}
            </p>
          )}
          <p
            className={`font-heading font-bold ${
              item.showCategoryTop ? "text-lg" : "text-base"
            } leading-snug`}
          >
            {item.headline}
          </p>
        </div>
      </div>
    </button>
  );
}

export default function CaseStudiesSection({ onSelectCaseStudy }: CaseStudiesSectionProps) {
  const col1 = Object.values(CASE_STUDIES).filter((c) => c.column === 1);
  const col2 = Object.values(CASE_STUDIES).filter((c) => c.column === 2);
  const col3 = Object.values(CASE_STUDIES).filter((c) => c.column === 3);

  return (
    <section
      className="py-16 sm:py-20 md:py-28 relative bg-[#faf9f5] overflow-hidden text-zinc-900"
      id="projects"
    >
      <div className="w-[92%] sm:w-[90%] md:w-[87%] max-w-8xl mx-auto">
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[54px] text-slate-950 tracking-tight leading-[1.12]">
            From complex challenges to
            <br className="hidden sm:inline" /> software that works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-start">
          {/* Column 1 */}
          <div className="flex flex-col gap-5 lg:gap-6">
            {col1.map((item) => (
              <CaseStudyCard key={item.key} item={item} onSelect={onSelectCaseStudy} />
            ))}
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-5 lg:gap-6">
            {col2.map((item) => (
              <CaseStudyCard key={item.key} item={item} onSelect={onSelectCaseStudy} />
            ))}

            <div className="flex flex-col items-center justify-center text-center p-6 sm:p-8 h-[250px] sm:h-[270px] lg:h-[290px] rounded-xl border border-zinc-200/80 bg-white/60">
              <span className="font-heading font-black text-5xl sm:text-6xl lg:text-7xl text-slate-950 tracking-tight leading-none">
                50+
              </span>
              <h4 className="font-heading font-bold text-xl sm:text-2xl text-slate-950 mt-2 sm:mt-3">
                Products Delivered
              </h4>
              <p className="font-body text-xs sm:text-sm text-zinc-600 max-w-[280px] mx-auto mt-2 leading-relaxed">
                See how we turn ideas into scalable digital products
              </p>
              <button
                type="button"
                onClick={() => onSelectCaseStudy("vibeo")}
                className="inline-flex items-center gap-2.5 rounded-full pl-5 pr-2.5 py-2 bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold tracking-wide mt-5 transition-all shadow-md group/btn cursor-pointer"
              >
                <span>Explore Our Work</span>
                <span className="w-6 h-6 rounded-full bg-white text-slate-950 flex items-center justify-center shrink-0 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3.5 h-3.5"
                  >
                    <path d="M6 18 17.5 6.5" />
                    <path d="M8.5 6.5h9v9" />
                  </svg>
                </span>
              </button>
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-5 lg:gap-6 md:col-span-2 lg:col-span-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 lg:gap-6">
              {col3.map((item) => (
                <CaseStudyCard key={item.key} item={item} onSelect={onSelectCaseStudy} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}