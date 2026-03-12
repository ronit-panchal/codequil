import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "gradient" | "solid";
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
        <div className="relative border-2 border-foreground bg-background rotate-[-6deg]">
          <img
            src="/codequil-sticker.svg"
            alt="CodeQuil tech sticker"
            className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11"
          />
        </div>
      </div>
      <span
        className={cn(
          "font-semibold tracking-[0.4em] uppercase text-sm sm:text-base md:text-lg lg:text-xl",
          variant === "gradient"
            ? "bg-gradient-to-r from-[#fdfbff] via-[#f8d7f0] to-[#f2b6db] bg-clip-text text-transparent"
            : "text-black"
        )}
      >
        CODEQUIL
      </span>
    </div>
  );
};

export default Logo;

