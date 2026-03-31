import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "gradient" | "solid";
};

const MinimalMark = ({ className }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("block text-primary", className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M32 10L52 22V42L32 54L12 42V22L32 10Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M32 20L44 28V36L32 44L20 36V28L32 20Z"
        fill="currentColor"
      />
    </svg>
  );
};

const Logo = ({ className, variant = "gradient" }: LogoProps) => {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 sm:gap-3 select-none",
        className
      )}
    >
      <div className="relative flex items-center justify-center">
        <MinimalMark className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 text-primary" />
      </div>
      <span className="font-heading font-bold uppercase text-lg sm:text-xl md:text-2xl tracking-widest text-foreground">
        CODEQUIL
      </span>
    </div>
  );
}

export default Logo;
