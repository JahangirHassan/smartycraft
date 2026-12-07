"use client";

import { useEffect, useState } from "react";
import BrandLogo from "./BrandLogo";
import { NAV_LINKS } from "@/data/smartycraftData";

interface NavbarProps {
  onOpenConsultation: (topic: string) => void;
  drawerOpen: boolean;
  onSetDrawerOpen: (open: boolean) => void;
}

export default function Navbar({
  onOpenConsultation,
  drawerOpen,
  onSetDrawerOpen,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero-section");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      let current = "hero-section";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY >= top - 220) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        id="main-header"
        className={`fixed left-0 right-0 top-0 z-50 flex items-center transition-all duration-300 h-20 sm:h-24 ${
          scrolled
            ? " backdrop-blur-md border-b border-zinc-200/70 shadow-xs"
            : "bg-transparent"
        }`}
      >
        <div className="w-[92%] sm:w-[90%] md:w-[87%] max-w-8xl mx-auto flex items-center justify-between">
          <a href="#hero-section" className="focus:outline-none">
            <BrandLogo variant="darkText" size="md" />
          </a>

          <nav
            className="hidden lg:flex items-center gap-6 xl:gap-8"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`text-base transition-colors duration-200 relative py-1 ${
                    isActive
                      ? "font-bold text-slate-950"
                      : "font-semibold text-slate-800 hover:text-black"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-0.5 rounded-full bg-slate-950 transition-opacity ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:flex">
            <button
              type="button"
              onClick={() => onOpenConsultation("General Consultation")}
              className="group relative inline-flex items-center justify-center font-heading font-semibold rounded-full focus:outline-none cursor-pointer transition-all duration-300 whitespace-nowrap overflow-hidden bg-[#09090b] hover:bg-zinc-800 active:scale-[0.98] text-white border border-white/30 shadow-sm px-7 py-3 text-base gap-2.5"
            >
              <span
                className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/70 to-transparent pointer-events-none opacity-80"
                aria-hidden="true"
              />
              <span
                className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out pointer-events-none skew-x-12"
                aria-hidden="true"
              />
              <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
                Get a consultation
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
          </div>

          <button
            id="mobile-menu-open"
            type="button"
            onClick={() => onSetDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            className="lg:hidden transition-colors cursor-pointer text-slate-950 hover:text-black p-2 rounded-lg"
            aria-label="Toggle Menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 5h16" />
              <path d="M4 12h16" />
              <path d="M4 19h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      <div
        id="mobile-drawer"
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${
          drawerOpen
            ? "visible pointer-events-auto opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      >
        <div
          onClick={() => onSetDrawerOpen(false)}
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${
            drawerOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute top-0 right-0 h-dvh w-[85%] sm:w-96 bg-[#faf9f5] border-l border-zinc-200 transition-transform duration-500 ease-in-out shadow-2xl ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full p-6 sm:p-8">
            <div className="flex items-center justify-between mb-10">
              <a
                href="#hero-section"
                onClick={() => onSetDrawerOpen(false)}
                className="inline-flex items-center gap-2"
              >
                <BrandLogo variant="darkText" size="sm" />
              </a>
              <button
                type="button"
                onClick={() => onSetDrawerOpen(false)}
                className="text-zinc-600 hover:text-slate-950 transition-colors p-2 cursor-pointer"
                aria-label="Close Menu"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => onSetDrawerOpen(false)}
                    className={`text-2xl font-semibold py-4 border-b border-zinc-200/70 transition-all duration-300 ${
                      isActive
                        ? "text-slate-950 pl-2"
                        : "text-zinc-600 hover:text-slate-950 hover:pl-2"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-auto pb-8">
              <button
                type="button"
                onClick={() => {
                  onSetDrawerOpen(false);
                  onOpenConsultation("Mobile Menu Inquiry");
                }}
                className="w-full group relative inline-flex items-center justify-center font-heading font-semibold rounded-full focus:outline-none cursor-pointer transition-all duration-300 overflow-hidden bg-slate-950 hover:bg-slate-800 text-white border border-white/30 px-6 py-4 text-base gap-2.5 shadow-lg"
              >
                <span>Let&apos;s Build</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                  <path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
