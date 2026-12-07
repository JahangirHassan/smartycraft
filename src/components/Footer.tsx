"use client";

import BrandLogo from "./BrandLogo";
import { FOOTER_SERVICES, SOCIAL_LINKS } from "@/data/smartycraftData";

interface FooterProps {
  onOpenConsultation: (topic: string) => void;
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
                      className="group relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden inline-flex items-center justify-center cursor-pointer transition-all duration-300 liquid hover:-translate-y-0.5"
                    >
                      <i
                        className={`${social.iconClass} text-white text-sm sm:text-base transition-transform duration-300 group-hover:scale-110`}
                      />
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
                <li key={service}>
                  <a
                    href="#services"
                    className="text-white/80 hover:text-white hover:translate-x-0.5 transition-all text-[14.5px] block leading-snug"
                  >
                    {service}
                  </a>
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
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onOpenConsultation("Privacy Policy Inquiry");
              }}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onOpenConsultation("Terms & Conditions Inquiry");
              }}
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}