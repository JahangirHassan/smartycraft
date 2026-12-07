"use client";

import { CASE_STUDIES, CaseStudyKey } from "@/data/smartycraftData";

interface CaseStudyModalProps {
  selectedKey: CaseStudyKey | null;
  onClose: () => void;
  onBuildSimilar: (topic: string) => void;
}

export default function CaseStudyModal({
  selectedKey,
  onClose,
  onBuildSimilar,
}: CaseStudyModalProps) {
  if (!selectedKey) return null;

  const data = CASE_STUDIES[selectedKey];
  if (!data) return null;

  return (
    <div
      id="casestudy-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="casestudy-modal-title"
    >
      <div className="relative w-full max-w-2xl rounded-2xl bg-white text-zinc-900 overflow-hidden shadow-2xl border border-zinc-200">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-950/80 text-white hover:bg-slate-950 flex items-center justify-center cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="h-56 sm:h-64 w-full relative bg-slate-900">
          <img
            src={data.image}
            alt={data.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = data.fallbackImage;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-6">
            <span className="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-sky-500 text-white font-semibold">
              {data.category}
            </span>
            <h3
              id="casestudy-modal-title"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-white mt-2"
            >
              {data.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">{data.summary}</p>

          <div className="grid grid-cols-3 gap-3 border-y border-zinc-200 py-4">
            {data.metrics.map((metric) => (
              <div key={metric.label} className="text-center">
                <div className="font-heading text-xl sm:text-2xl font-extrabold text-slate-950">
                  {metric.value}
                </div>
                <div className="text-[11px] font-mono uppercase text-zinc-500 mt-0.5">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex flex-wrap gap-2">
              {data.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium px-2.5 py-1 rounded-md bg-zinc-100 text-zinc-700 border border-zinc-200"
                >
                  {tag}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBuildSimilar(`Similar to ${data.title}`);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 hover:bg-slate-800 text-white px-5 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <span>Build Something Similar</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                className="w-3.5 h-3.5"
              >
                <path d="M6 18 17.5 6.5" />
                <path d="M8.5 6.5h9v9" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}