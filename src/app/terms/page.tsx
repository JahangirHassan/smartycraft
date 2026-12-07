import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";

export const metadata: Metadata = {
  title: "Terms & Conditions | SmartyCraft",
  description: "Terms governing the use of the SmartyCraft website and consultation services.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#faf9f5] text-zinc-900">
      <header className="border-b border-zinc-200/80 bg-[#faf9f5]/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 w-[92%] max-w-4xl items-center justify-between">
          <Link href="/">
            <BrandLogo variant="darkText" size="md" />
          </Link>
          <Link
            href="/"
            className="text-sm font-semibold text-slate-900 hover:underline"
          >
            Back to Home
          </Link>
        </div>
      </header>

      <main className="mx-auto w-[92%] max-w-4xl py-16 sm:py-24">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-700">
          Legal
        </p>
        <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-4 text-sm text-zinc-500">Last updated: December 2026</p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-zinc-700">
          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-slate-950">
              1. Use of Website
            </h2>
            <p>
              This website is operated by SmartyCraft LLC for informational purposes and to
              facilitate project inquiries. Case studies, metrics, and insights are provided
              for general overview and do not constitute a binding service agreement.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-slate-950">
              2. Intellectual Property
            </h2>
            <p>
              All branding, copy, graphics, and source materials presented on this site are
              the property of SmartyCraft LLC or their respective owners and may not be
              reproduced without permission.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-slate-950">
              3. Project Engagements &amp; Contact
            </h2>
            <p>
              All software development and consulting services are governed by separate
              written Master Services Agreements. For questions, email{" "}
              <a
                href="mailto:info@smartycraft.com"
                className="font-semibold text-sky-700 underline"
              >
                info@smartycraft.com
              </a>
              .
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
