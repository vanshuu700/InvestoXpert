import Link from "next/link";

interface InvestoXpertLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function InvestoXpertLogo({
  variant = "light",
  className = "",
}: InvestoXpertLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      aria-label="InvestoXpert Home"
      className={`group inline-flex items-center gap-2.5 focus:outline-none ${className}`}
    >
      {/* Faceted geometric diamond-prism mark matching the Figma InvestoXpert icon */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9"
        aria-hidden="true"
      >
        <g transform="rotate(45 20 20)">
          <rect x="7" y="7" width="13" height="13" rx="1.5" fill="#E61E5C" />
          <rect x="20" y="7" width="13" height="13" rx="1.5" fill="#FF6B2C" />
          <rect x="7" y="20" width="13" height="13" rx="1.5" fill="#00A8E8" />
          <rect x="20" y="20" width="13" height="13" rx="1.5" fill="#FACC15" />
          <path d="M20 7L33 20H20V7Z" fill="#7C3AED" fillOpacity="0.65" />
          <path d="M7 20L20 33V20H7Z" fill="#10B981" fillOpacity="0.6" />
          <rect
            x="15.5"
            y="15.5"
            width="9"
            height="9"
            rx="1"
            fill={isLight ? "#FFFFFF" : "#111118"}
            fillOpacity="0.95"
          />
        </g>
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`text-[13px] font-extrabold tracking-[0.06em] sm:text-[14px] ${
            isLight ? "text-white" : "text-[#111118]"
          }`}
        >
          INVESTO<sup className="ml-0.5 text-[7px] font-semibold opacity-80">®</sup>
        </span>
        <span
          className={`text-[13px] font-extrabold tracking-[0.06em] sm:text-[14px] ${
            isLight ? "text-white" : "text-[#111118]"
          }`}
        >
          XPERT
        </span>
        <span
          className={`mt-0.5 text-[7.5px] font-medium tracking-[0.08em] ${
            isLight ? "text-white/75" : "text-[#5A5D6C]"
          }`}
        >
          Building Trust
        </span>
      </div>
    </Link>
  );
}
