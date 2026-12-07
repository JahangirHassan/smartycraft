interface BrandLogoProps {
  variant?: "darkText" | "lightText";
  size?: "sm" | "md" | "lg";
}

export default function BrandLogo({
  variant = "darkText",
  size = "md",
}: BrandLogoProps) {
  const iconBoxSize =
    size === "sm"
      ? "w-8 h-8 rounded-lg"
      : size === "lg"
      ? "w-11 h-11 rounded-xl"
      : "w-9 h-9 sm:w-10 sm:h-10 rounded-xl";

  const svgSize = size === "sm" ? 18 : size === "lg" ? 24 : 22;

  const textClass =
    size === "sm"
      ? "text-xl"
      : size === "lg"
      ? "text-2xl sm:text-3xl"
      : "text-xl sm:text-2xl";

  const nameColor = variant === "lightText" ? "text-white" : "text-slate-950";
  const accentColor = variant === "lightText" ? "text-sky-400" : "text-sky-600";
  const boxStyle =
    variant === "lightText"
      ? "bg-white/10 border border-white/20"
      : "bg-slate-950 shadow-sm group-hover:scale-105 transition-transform";

  return (
    <span className="inline-flex items-center gap-2.5 group">
      <span className={`${iconBoxSize} ${boxStyle} flex items-center justify-center`}>
        <svg
          width={svgSize}
          height={svgSize}
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14 3L24 8.75V20.25L14 26L4 20.25V8.75L14 3Z"
            stroke="#38BDF8"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M14 9L19.5 12.2V18.6L14 21.8L8.5 18.6V12.2L14 9Z"
            fill="white"
          />
          <circle cx="14" cy="15.4" r="2.1" fill="#0284C7" />
        </svg>
      </span>
      <span className={`font-heading font-extrabold ${textClass} tracking-tight ${nameColor}`}>
        Smarty<span className={accentColor}>Craft</span>
      </span>
    </span>
  );
}