export default function AboutSplitSection() {
  return (
    <section
      id="about"
      className="w-full bg-[#0a0a0a] text-white"
      aria-label="How we create impact"
    >
      <div className="mx-auto w-[92%] max-w-8xl">
        <div className="grid min-h-[520px] lg:h-[760px] xl:h-[820px] grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col justify-between py-12 sm:py-16 lg:py-20 xl:py-24 lg:pr-12">
            <div className="max-w-2xl">
              <p className="mb-7 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400 sm:text-sm">
                Your digital product partner
              </p>
              <h2 className="font-heading text-4xl sm:text-6xl lg:text-7xl xl:text-[80px] font-semibold tracking-tight leading-[1.04]">
                From idea to
                <br />
                everyday impact
              </h2>
              <p className="mt-8 max-w-xl font-body text-xl leading-relaxed text-zinc-300 sm:text-2xl">
                We help organizations unlock growth and efficiency through data-driven consulting
                and intelligent automation.
              </p>
              <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-zinc-400 sm:text-lg">
                From the first product decision to the systems your team uses every day, we turn
                complex challenges into clear, reliable digital experiences.
              </p>
              <div className="mt-10 grid max-w-xl grid-cols-1 gap-6 border-t border-white/15 pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-heading text-2xl font-semibold text-white">Strategy</p>
                  <p className="mt-1 text-sm text-zinc-400">Clear direction</p>
                </div>
                <div>
                  <p className="font-heading text-2xl font-semibold text-white">Build</p>
                  <p className="mt-1 text-sm text-zinc-400">Reliable systems</p>
                </div>
                <div>
                  <p className="font-heading text-2xl font-semibold text-white">Scale</p>
                  <p className="mt-1 text-sm text-zinc-400">Lasting momentum</p>
                </div>
              </div>
            </div>
            <p className="mt-12 font-body text-base text-zinc-300 sm:text-lg tracking-wide">
              AI &nbsp;·&nbsp; Web &nbsp;·&nbsp; Mobile &nbsp;·&nbsp; Design &nbsp;·&nbsp; Cloud
            </p>
          </div>

          <div className="relative min-h-[380px] overflow-hidden lg:min-h-0 rounded-t-2xl lg:rounded-none">
            <img
              alt="Mobile app interface on a phone"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center"
              src="https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1400&q=90"
              onError={(e) => {
                e.currentTarget.src =
                  "https://placehold.co/1200x900/18181b/ffffff?text=SmartyCraft+Product+Design";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/40 via-transparent to-transparent lg:from-[#0a0a0a]/25" />
          </div>
        </div>
      </div>
    </section>
  );
}