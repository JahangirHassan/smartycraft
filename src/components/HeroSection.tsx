"use client";

import { useEffect, useRef } from "react";

interface HeroSectionProps {
  onOpenConsultation: (topic: string) => void;
}

interface SkyBlob {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  color: string;
}

function ClientLogosSet({ hidden = false }: { hidden?: boolean }) {
  const logoFont = "var(--font-plus-jakarta-sans), sans-serif";
  return (
    <div aria-hidden={hidden || undefined} className="contents">
      <div className="h-6 sm:h-7 md:h-8 w-28 sm:w-32 shrink-0 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity text-white">
        <svg className="h-6 w-auto" viewBox="0 0 140 32" fill="currentColor" aria-label={hidden ? undefined : "Nexus"}>
          <path d="M8 24V8h4l8 10V8h4v16h-4l-8-10v10H8zm26-8c0-4.8 3.6-8.3 8.4-8.3 4.8 0 8.2 3.5 8.2 8.3 0 .5-.1 1-.1 1.4H38.2c.4 2.1 2.1 3.4 4.3 3.4 1.8 0 3.1-.7 3.9-1.9l3.1 2c-1.5 2.1-3.9 3.3-7.1 3.3-4.9 0-8.4-3.4-8.4-8.2zm4.3-1.4h8.2c-.3-2-1.8-3.3-4.1-3.3-2.2 0-3.7 1.3-4.1 3.3zM53 8h4.5l3.5 5.3L64.5 8H69l-5.7 7.8L69.3 24h-4.6l-3.7-5.5-3.7 5.5h-4.5l6-8.2L53 8zm19 0h4v9.4c0 2.2 1.3 3.5 3.3 3.5s3.3-1.3 3.3-3.5V8h4v9.5c0 4.3-2.9 6.8-7.3 6.8s-7.3-2.5-7.3-6.8V8zm18 13.5l2.4-2.7c1.4 1.3 3.1 2 4.9 2 1.6 0 2.5-.6 2.5-1.6 0-1.1-1.1-1.5-3.2-2-3.4-.8-5.9-1.9-5.9-5 0-3 2.6-5 6.3-5 2.6 0 4.9.8 6.6 2.2l-2.2 2.8c-1.3-1-2.8-1.6-4.4-1.6-1.5 0-2.3.6-2.3 1.5 0 1 1 1.4 3.1 1.9 3.5.8 6 2 6 5.1 0 3.2-2.7 5.2-6.6 5.2-2.9 0-5.4-.9-7.2-2.8z" />
        </svg>
      </div>
      <div className="h-6 sm:h-7 md:h-8 w-28 sm:w-32 shrink-0 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity text-white">
        <svg className="h-6 w-auto" viewBox="0 0 150 32" fill="currentColor">
          <circle cx="14" cy="16" r="7" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="14" cy="16" r="2.5" />
          <text
            x="28"
            y="22"
            fontFamily={logoFont}
            fontWeight="800"
            fontSize="17"
            letterSpacing="1.5"
          >
            STRATOS
          </text>
        </svg>
      </div>
      <div className="h-6 sm:h-7 md:h-8 w-28 sm:w-32 shrink-0 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity text-white">
        <svg className="h-6 w-auto" viewBox="0 0 140 32" fill="currentColor">
          <polygon points="6,8 14,24 22,8 17.5,8 14,16 10.5,8" />
          <text
            x="27"
            y="22"
            fontFamily={logoFont}
            fontWeight="700"
            fontSize="17"
            letterSpacing="1"
          >
            VELOCE
          </text>
        </svg>
      </div>
      <div className="h-6 sm:h-7 md:h-8 w-28 sm:w-32 shrink-0 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity text-white">
        <svg className="h-6 w-auto" viewBox="0 0 140 32" fill="currentColor">
          <rect x="6" y="8" width="6" height="16" rx="1.5" />
          <rect x="14" y="13" width="6" height="11" rx="1.5" opacity="0.7" />
          <text
            x="26"
            y="22"
            fontFamily={logoFont}
            fontWeight="800"
            fontSize="17"
            letterSpacing="1.2"
          >
            LUMINA
          </text>
        </svg>
      </div>
      <div className="h-6 sm:h-7 md:h-8 w-28 sm:w-32 shrink-0 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity text-white">
        <svg className="h-6 w-auto" viewBox="0 0 148 32" fill="currentColor">
          <path d="M14 7l7 4v10l-7 4-7-4V11l7-4z" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <text
            x="27"
            y="22"
            fontFamily={logoFont}
            fontWeight="800"
            fontSize="17"
            letterSpacing="1"
          >
            QUANTIX
          </text>
        </svg>
      </div>
      <div className="h-6 sm:h-7 md:h-8 w-28 sm:w-32 shrink-0 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity text-white">
        <svg className="h-6 w-auto" viewBox="0 0 140 32" fill="currentColor">
          <path d="M14 6L22 24H18L14 14.5L10 24H6L14 6Z" />
          <text
            x="27"
            y="22"
            fontFamily={logoFont}
            fontWeight="700"
            fontSize="17"
            letterSpacing="1.5"
          >
            AETHER
          </text>
        </svg>
      </div>
      <div className="h-6 sm:h-7 md:h-8 w-32 sm:w-36 shrink-0 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity text-white">
        <svg className="h-6 w-auto" viewBox="0 0 165 32" fill="currentColor">
          <circle cx="12" cy="16" r="5" />
          <circle cx="21" cy="16" r="5" opacity="0.55" />
          <text
            x="32"
            y="22"
            fontFamily={logoFont}
            fontWeight="800"
            fontSize="16.5"
            letterSpacing="1"
          >
            CRESTLINE
          </text>
        </svg>
      </div>
      <div className="h-6 sm:h-7 md:h-8 w-28 sm:w-32 shrink-0 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity text-white">
        <svg className="h-6 w-auto" viewBox="0 0 130 32" fill="currentColor">
          <path
            d="M14 7v18M5 16h18M8 10l12 12M20 10L8 22"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <text
            x="29"
            y="22"
            fontFamily={logoFont}
            fontWeight="800"
            fontSize="17"
            letterSpacing="2"
          >
            SOLIS
          </text>
        </svg>
      </div>
    </div>
  );
}

export default function HeroSection({ onOpenConsultation }: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let blobs: SkyBlob[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = canvas.width = rect.width;
      height = canvas.height = rect.height;
      const baseRadius = Math.max(width, height);

      blobs = [
        {
          x: width * 0.2,
          y: height * 0.25,
          r: baseRadius * 0.42,
          vx: 0.18,
          vy: 0.06,
          color: "rgba(255, 255, 255, 0.48)",
        },
        {
          x: width * 0.78,
          y: height * 0.22,
          r: baseRadius * 0.38,
          vx: -0.15,
          vy: 0.08,
          color: "rgba(224, 242, 254, 0.45)",
        },
        {
          x: width * 0.5,
          y: height * 0.65,
          r: baseRadius * 0.45,
          vx: 0.12,
          vy: -0.07,
          color: "rgba(186, 230, 253, 0.35)",
        },
        {
          x: width * 0.85,
          y: height * 0.75,
          r: baseRadius * 0.35,
          vx: -0.14,
          vy: -0.05,
          color: "rgba(255, 255, 255, 0.32)",
        },
      ];
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      for (const b of blobs) {
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < -b.r * 0.3 || b.x > width + b.r * 0.3) b.vx *= -1;
        if (b.y < -b.r * 0.3 || b.y > height + b.r * 0.3) b.vy *= -1;

        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        grad.addColorStop(0, b.color);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
      animationFrameId = window.requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      id="hero-section"
      className="relative isolate w-full min-h-screen flex flex-col justify-between pt-28 pb-4 sm:pt-32 sm:pb-6 lg:pt-36 lg:pb-8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #b3d9ff 0%, #b3d9ff 28%, #80b3ff 68%, #6699e6 100%)",
        }}
      >
        <canvas
          ref={canvasRef}
          id="sky-canvas"
          className="absolute inset-0 block w-full h-full"
        />
        <div className="sky-grain absolute inset-0 pointer-events-none" />
      </div>

      <div className="relative z-10 w-[94%] sm:w-[92%] md:w-[90%] max-w-7xl mx-auto my-auto flex flex-col items-center text-center">
        <div className="w-full max-w-4xl lg:max-w-5xl xl:max-w-6xl mx-auto flex flex-col items-center">
          <h1 className="font-heading font-semibold leading-[1.14] tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[70px] 2xl:text-[76px] text-slate-950">
            <span className="block md:whitespace-nowrap">Building the future with AI</span>
            <span className="block md:whitespace-nowrap mt-1 sm:mt-2">
              and intelligent strategy
            </span>
          </h1>
          <p className="mt-5 sm:mt-6 text-sm sm:text-base md:text-lg lg:text-xl text-slate-800/90 max-w-xl sm:max-w-2xl lg:max-w-3xl leading-relaxed">
            We partner with ambitious organizations to unlock scalable growth, operational
            excellence, and lasting competitive advantage through data-driven consulting and
            intelligent automation.
          </p>

          <div className="mt-6 sm:mt-8 md:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenConsultation("Hero Get Started")}
              className="group relative inline-flex items-center justify-center font-heading font-semibold rounded-full focus:outline-none cursor-pointer transition-all duration-300 whitespace-nowrap overflow-hidden bg-black hover:bg-zinc-800 active:scale-[0.98] text-white border border-white/30 px-6 sm:px-9 py-3.5 sm:py-4 h-14 sm:h-[66px] tracking-wide text-sm sm:text-base gap-3 shadow-sm"
            >
              <span
                className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/70 to-transparent pointer-events-none opacity-80"
                aria-hidden="true"
              />
              <span
                className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out pointer-events-none skew-x-12"
                aria-hidden="true"
              />
              <span className="relative z-10 inline-flex items-center justify-center gap-3">
                Let&apos;s get Started
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="w-[1.1em] h-[1.1em] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <path d="M6 18 17.5 6.5" />
                  <path d="M8.5 6.5h9v9" />
                </svg>
              </span>
            </button>

            <a
              href="#projects"
              className="group relative inline-flex items-center justify-center font-heading font-semibold rounded-full focus:outline-none cursor-pointer transition-all duration-300 whitespace-nowrap overflow-hidden bg-transparent border-2 border-slate-950/70 hover:border-slate-950 text-slate-950 hover:bg-slate-950/5 px-6 sm:px-9 py-3.5 sm:py-4 h-14 sm:h-[66px] tracking-wide text-sm sm:text-base"
            >
              <span className="relative z-10 inline-flex items-center justify-center">
                View our work
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 w-[94%] sm:w-[90%] md:w-[87%] max-w-8xl mx-auto mt-8 sm:mt-10 pt-2 pb-2 overflow-hidden">
        <div className="animate-marquee gap-10 sm:gap-14 md:gap-16 items-center">
          <ClientLogosSet />
          <ClientLogosSet hidden />
        </div>
      </div>
    </section>
  );
}