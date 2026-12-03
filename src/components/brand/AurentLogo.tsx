import Link from "next/link";

interface AurentLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

export function AurentMonogram({
  className = "w-8 h-8",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={32}
      height={32}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        stroke={color}
        strokeWidth="1.2"
        strokeOpacity="0.6"
      />
      <path
        d="M11 30L19.5 10L28 30"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="square"
      />
      <path
        d="M14.2 23.5H24.8"
        stroke="#B1845D"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
      <path
        d="M21 10V30H30"
        stroke={color}
        strokeWidth="1.2"
        strokeOpacity="0.45"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function AurentLogo({
  variant = "dark",
  compact = false,
  className = "",
}: AurentLogoProps) {
  const titleColor = variant === "light" ? "text-white" : "text-ink";
  const subtitleColor =
    variant === "light" ? "text-champagne" : "text-bronze-dark";
  const monogramColor = variant === "light" ? "#FFFFFF" : "#1C1C19";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze ${className}`}
      aria-label="Aurent Legal — Home"
    >
      <AurentMonogram
        className="w-8 h-8 shrink-0 transition-transform duration-300 group-hover:scale-105"
        color={monogramColor}
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif tracking-[0.14em] uppercase ${
            compact ? "text-base" : "text-lg md:text-xl"
          } font-medium ${titleColor}`}
        >
          AURENT LEGAL
        </span>
        {!compact && (
          <span
            className={`text-[10px] tracking-[0.26em] uppercase mt-1 font-medium ${subtitleColor}`}
          >
            LAW &amp; ADVISORY
          </span>
        )}
      </div>
    </Link>
  );
}
