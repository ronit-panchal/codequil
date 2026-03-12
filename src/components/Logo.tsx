import { useId } from "react";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "gradient" | "solid";
};

const TechMark = ({ className }: { className?: string }) => {
  const uid = useId();
  const gId = `cq_g_${uid}`;
  const sId = `cq_s_${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("block", className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id={gId}
          x1="12"
          y1="10"
          x2="52"
          y2="54"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="hsl(var(--lime))" />
          <stop offset="1" stopColor="hsl(var(--cyan))" />
        </linearGradient>
        <filter
          id={sId}
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
          colorInterpolationFilters="sRGB"
        >
          <feDropShadow
            dx="0"
            dy="1"
            stdDeviation="0.2"
            floodOpacity="0.35"
          />
        </filter>
      </defs>

      {/* Hex base */}
      <path
        d="M26.5 11.3a11 11 0 0 1 11 0l12.7 7.3a11 11 0 0 1 5.5 9.5v7.8a11 11 0 0 1-5.5 9.5L37.5 52.7a11 11 0 0 1-11 0L13.8 45.4a11 11 0 0 1-5.5-9.5v-7.8a11 11 0 0 1 5.5-9.5L26.5 11.3Z"
        fill={`url(#${gId})`}
        stroke="currentColor"
        strokeWidth="3"
        filter={`url(#${sId})`}
      />

      {/* Circuit traces */}
      <path
        d="M19 26h8m10 0h8M24 38h6m4 0h6"
        stroke="hsl(var(--foreground) / 0.55)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M27 22v10m10-10v10"
        stroke="hsl(var(--foreground) / 0.5)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="19" cy="26" r="2" fill="hsl(var(--foreground) / 0.75)" />
      <circle cx="45" cy="26" r="2" fill="hsl(var(--foreground) / 0.75)" />
      <circle cx="24" cy="38" r="2" fill="hsl(var(--foreground) / 0.7)" />
      <circle cx="40" cy="38" r="2" fill="hsl(var(--foreground) / 0.7)" />

      {/* Neon corner chips */}
      <rect
        x="12.5"
        y="14"
        width="6"
        height="6"
        fill="hsl(var(--magenta))"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="45.5"
        y="44"
        width="6"
        height="6"
        fill="hsl(var(--cyan))"
        stroke="currentColor"
        strokeWidth="2"
      />

      {/* Quill nib (Q) */}
      <path
        d="M32 20c-6.8 0-12.3 5.5-12.3 12.3 0 6.8 5.5 12.3 12.3 12.3 2.1 0 4.1-.5 5.8-1.4l5.2 5.2"
        stroke="hsl(var(--foreground) / 0.95)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 26.5l-6.2 9.9c-.3.5.1 1.2.7 1.1l5.2-1.1 1.3 5.3c.2.7 1.1.9 1.6.3l6.2-9.9c.3-.5-.1-1.2-.7-1.1l-5.2 1.1-1.3-5.3c-.2-.7-1.1-.9-1.6-.3Z"
        fill="hsl(var(--background) / 0.85)"
        stroke="hsl(var(--foreground) / 0.95)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const Logo = ({ className, variant = "gradient" }: LogoProps) => {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 sm:gap-3",
        "select-none",
        className
      )}
    >
      <div className="relative">
        <div className="absolute inset-0 translate-x-1 translate-y-1 bg-black/80" />
        <div className="relative border-2 border-foreground bg-background rotate-[-6deg] text-foreground">
          <TechMark className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11" />
        </div>
      </div>
      <span className="font-semibold uppercase text-sm sm:text-base md:text-lg lg:text-xl">
        <span
          className={cn(
            "tracking-[0.32em]",
            variant === "gradient" ? "text-gradient-hot" : "text-foreground"
          )}
        >
          CODE
        </span>
        <span
          className={cn(
            "tracking-[0.32em]",
            variant === "gradient" ? "text-gradient-funky" : "text-foreground"
          )}
        >
          QUIL
        </span>
      </span>
    </div>
  );
};

export default Logo;

