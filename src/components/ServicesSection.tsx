"use client";

import { SERVICES } from "@/data/smartycraftData";

interface ServicesSectionProps {
  onOpenConsultation: (topic: string) => void;
}

export default function ServicesSection({ onOpenConsultation }: ServicesSectionProps) {
  return (
    <section
      className="layered-card-section py-20 sm:py-24 md:py-32 bg-[#faf9f5] relative text-zinc-900 border-t border-zinc-200/60"
      id="services"
    >
      <div className="w-[92%] sm:w-[90%] md:w-[87%] max-w-6xl mx-auto">
        <div className="max-w-4xl mx-auto text-center pt-4 sm:pt-8 md:pt-10 mb-12 sm:mb-16 md:mb-20">
          <h2 className="font-heading font-extrabold tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-[56px] text-slate-950 leading-[1.12]">
            Our core services.
          </h2>
        </div>

        <div className="relative w-full space-y-8 lg:space-y-12 pb-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="layered-card-section-card-sticky-wrapper scroll-mt-28"
              style={{ zIndex: service.zIndex, top: service.stickyTop }}
            >
              <div className={`layered-card ${service.cardClass} w-full`}>
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch h-auto lg:h-[470px] xl:h-[520px] 2xl:h-[560px]">
                  <div className="max-lg:order-2 lg:col-span-6 p-6 sm:p-8 lg:p-9 xl:p-12 flex flex-col justify-between">
                    <div>
                      <span
                        className={`inline-block text-xs sm:text-xs xl:text-sm font-bold uppercase tracking-wider px-3.5 py-1 rounded-full mb-3 sm:mb-4 w-fit ${service.badgeClass}`}
                      >
                        {service.badge}
                      </span>
                      <h3
                        className={`font-heading font-extrabold text-2xl sm:text-3xl lg:text-[32px] xl:text-[42px] tracking-tight leading-[1.12] mb-3 sm:mb-4 ${service.titleClass}`}
                      >
                        {service.title}
                      </h3>
                      <p
                        className={`font-body text-sm sm:text-base xl:text-[17px] leading-relaxed ${service.descClass}`}
                      >
                        {service.description}
                      </p>
                    </div>

                    <div className={`pt-5 xl:pt-7 mt-4 xl:mt-6 border-t ${service.borderClass}`}>
                      <div className="flex flex-wrap gap-2 mb-4 xl:mb-6">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`text-xs xl:text-sm font-medium px-3 py-1 rounded-md ${service.tagClass}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenConsultation(service.consultationTopic)}
                        className={`inline-flex items-center gap-2 rounded-full px-6 xl:px-7 py-2.5 xl:py-3.5 text-xs sm:text-sm xl:text-base font-semibold tracking-wide w-fit transition-all shadow-md cursor-pointer ${service.buttonClass}`}
                      >
                        <span>{service.ctaLabel}</span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-4 h-4 shrink-0"
                        >
                          <path d="M6 18 17.5 6.5" />
                          <path d="M8.5 6.5h9v9" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div
                    className={`max-lg:order-1 lg:col-span-6 relative w-full h-56 sm:h-72 lg:h-full overflow-hidden ${service.imageBgClass}`}
                  >
                    <img
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      src={service.image}
                      onError={(e) => {
                        e.currentTarget.src = service.fallbackImage;
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}