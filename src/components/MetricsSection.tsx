import { METRICS } from "@/data/smartycraftData";

export default function MetricsSection() {
  return (
    <section
      id="challenges"
      className="relative isolate overflow-hidden bg-[#071a38] py-16 text-white sm:py-20 md:py-28 lg:py-32"
    >
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,rgba(56,189,248,0.38),transparent_30%),radial-gradient(circle_at_80%_68%,rgba(37,99,235,0.45),transparent_36%),linear-gradient(120deg,#061833_0%,#0b4d8c_52%,#0a2758_100%)]"
      />
      <div className="mx-auto w-[92%] max-w-8xl sm:w-[90%] md:w-[87%]">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
          <h2 className="max-w-3xl font-heading text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Partnering on your
            <br />
            AI journey.
          </h2>
          <p className="max-w-md self-start font-body text-lg leading-relaxed text-white/90 sm:text-xl lg:pt-2">
            We turn ambitious ideas into scalable software, combining thoughtful product strategy,
            expert engineering, and practical AI solutions.
          </p>
        </div>

        <div className="mt-14 grid divide-y divide-white/25 border-t border-white/25 sm:mt-16 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:mt-24 lg:grid-cols-4">
          {METRICS.map((metric, idx) => (
            <div
              key={metric.value}
              className={`px-5 py-10 sm:px-8 lg:px-10 lg:py-14 ${idx === 0 ? "sm:first:pl-0" : ""}`}
            >
              <div className="font-heading text-6xl font-medium tracking-tight sm:text-7xl lg:text-8xl">
                {metric.value}
              </div>
              <p className="mt-7 font-mono text-xs font-medium uppercase leading-6 tracking-wider text-white/90 sm:text-sm">
                {metric.line1}
                <br />
                {metric.line2}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}