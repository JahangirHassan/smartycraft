"use client";

import Link from "next/link";
import BrandLogo from "./BrandLogo";
import {
  FOOTER_SERVICES,
  SOCIAL_LINKS,
  SocialIconKey,
} from "@/data/smartycraftData";

interface FooterProps {
  onOpenConsultation: (topic: string) => void;
}

function SocialIcon({ icon }: { icon: SocialIconKey }) {
  switch (icon) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H7.6v3h2.7v8h3.2z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
        </svg>
      );
  }
}

export default function Footer({ onOpenConsultation }: FooterProps) {
  return (
    <footer
      id="contact"
      className="relative bg-[#090d16] text-white pt-20 pb-8 overflow-hidden border-t border-white/15"
    >
      <div className="relative z-10 w-[92%] sm:w-[90%] md:w-[87%] max-w-8xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          {/* Columns 1-2 */}
          <div className="lg:col-span-2 space-y-7 mb-5">
            <a href="#hero-section" className="inline-flex items-center">
              <BrandLogo variant="lightText" size="lg" />
            </a>

            <p className="text-white/85 text-sm sm:text-[15px] leading-[1.85] max-w-md">
              At SmartyCraft, we deliver tailored software development services designed to meet your
              unique business needs. By deeply understanding your goals, we create innovative
              solutions that help you thrive in today&apos;s competitive market. Our commitment to
              quality ensures technology that aligns with your vision and drives success.
            </p>

            <div className="pt-1">
              <ul className="flex items-center gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="group relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden inline-flex items-center justify-center cursor-pointer transition-all duration-300 liquid hover:-translate-y-0.5 text-white"
                    >
                      <span className="transition-transform duration-300 group-hover:scale-110">
                        <SocialIcon icon={social.icon} />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white tracking-wide">Services</h4>
            <ul className="space-y-3">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.label}>
                  {service.topic ? (
                    <button
                      type="button"
                      onClick={() => onOpenConsultation(service.topic!)}
                      className="text-left text-white/80 hover:text-white hover:translate-x-0.5 transition-all text-[14.5px] block leading-snug cursor-pointer"
                    >
                      {service.label}
                    </button>
                  ) : (
                    <a
                      href={service.href}
                      className="text-white/80 hover:text-white hover:translate-x-0.5 transition-all text-[14.5px] block leading-snug"
                    >
                      {service.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white tracking-wide">Company</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#about"
                  className="text-white/80 hover:text-white hover:translate-x-0.5 transition-all text-[14.5px] block leading-snug"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-white/80 hover:text-white hover:translate-x-0.5 transition-all text-[14.5px] block leading-snug"
                >
                  What We Do
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="text-white/80 hover:text-white hover:translate-x-0.5 transition-all text-[14.5px] block leading-snug"
                >
                  Our Work
                </a>
              </li>
              <li>
                <a
                  href="#blogs"
                  className="text-white/80 hover:text-white hover:translate-x-0.5 transition-all text-[14.5px] block leading-snug"
                >
                  Insights
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenConsultation("Footer Contact")}
                  className="text-white/80 hover:text-white hover:translate-x-0.5 transition-all text-[14.5px] block leading-snug cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5: Connect */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white tracking-wide">Connect</h4>
            <div className="space-y-3.5 text-[14px]">
              <div className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-sky-400 shrink-0"
                  aria-hidden="true"
                >
                  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                </svg>
                <a
                  href="mailto:info@smartycraft.com"
                  className="text-white/85 hover:text-white transition-colors underline-offset-2 hover:underline"
                >
                  info@smartycraft.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-sky-400 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                </svg>
                <a
                  href="tel:+19453605927"
                  className="text-white/85 hover:text-white transition-colors underline-offset-2 hover:underline"
                >
                  +1 (945) 360 5927
                </a>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-sky-400 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                </svg>
                <a
                  href="tel:+923222322022"
                  className="text-white/85 hover:text-white transition-colors underline-offset-2 hover:underline"
                >
                  +92 322 2322022
                </a>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-sky-400 shrink-0 mt-1"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="text-white/80 leading-relaxed">
                  SMARTY CRAFT LLC, 30 N Gould St, Suite #61154, Sheridan, WY 82801, USA
                </p>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-sky-400 shrink-0 mt-1"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="text-white/80 leading-relaxed">
                  2nd Floor, 160-D Commercial Broadway, DHA Phase 8 Lahore, Pakistan
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/75">
          <p>
            © 2026 <span className="text-white font-semibold">SmartyCraft</span>. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
