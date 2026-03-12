import { motion } from "framer-motion";
import { Phone, ArrowRight, Sparkles } from "lucide-react";

const stats = [
  { value: "150+", label: "Projects Deployed", icon: "▲" },
  { value: "98%", label: "Uptime SLA", icon: "◆" },
  { value: "5+", label: "Years Experience", icon: "●" },
];

const Hero = () => {
  return (
    <section className="min-h-screen pt-14 sm:pt-16 md:pt-20 bg-background relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-dots opacity-10" />

      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16 lg:py-20 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center lg:gap-x-8">
          {/* Left Content */}
          <div className="space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-primary border-2 sm:border-4 border-foreground shadow-brutal">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="font-mono font-bold uppercase text-xs sm:text-sm">Digital Agency</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-[2.5rem] lg:text-5xl xl:text-[2.75rem] font-bold leading-tight">
              We Build Websites &{" "}
              <span className="text-gradient-funky">Grow Your Business</span>{" "}
              <span className="text-stroke">Digitally</span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-lg">
              From stunning websites to powerful marketing strategies—choose what you need. 
              Get custom websites, SEO, social media marketing, or the complete package.
            </p>

            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              <a
                href="tel:+918287391530"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 py-2.5 sm:px-6 sm:py-3.5 bg-secondary text-secondary-foreground font-bold uppercase tracking-wider text-xs sm:text-base border-2 sm:border-4 border-foreground shadow-brutal hover-brutal"
              >
                <Phone size={16} className="shrink-0 sm:w-[18px] sm:h-[18px]" />
                <span className="truncate">Get Free Consultation</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 py-2.5 sm:px-6 sm:py-3.5 bg-primary text-primary-foreground font-bold uppercase tracking-wider text-xs sm:text-base border-2 sm:border-4 border-foreground shadow-brutal hover-brutal"
              >
                <span className="truncate">View Services</span>
                <ArrowRight size={16} className="shrink-0 sm:w-[18px] sm:h-[18px]" />
              </a>
            </div>

            {/* Stats - always 3 in one row */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:gap-4 pt-5 sm:pt-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="flex items-center gap-1.5 sm:gap-2 px-2 py-1.5 sm:px-3 sm:py-2 lg:px-4 lg:py-3 bg-card border-2 sm:border-4 border-foreground min-w-0"
                >
                  <span className="text-base sm:text-lg lg:text-xl text-lime shrink-0">{stat.icon}</span>
                  <div className="min-w-0 overflow-hidden">
                    <div className="text-sm sm:text-base lg:text-lg font-bold text-gradient-hot leading-tight">{stat.value}</div>
                    <div className="text-[10px] sm:text-xs font-mono text-muted-foreground leading-tight">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Code Block */}
          <div className="hidden lg:flex lg:justify-center lg:items-center">
            <div className="bg-foreground text-background py-5 px-4 lg:py-6 lg:px-5 border-2 lg:border-4 border-foreground shadow-lime relative w-full max-w-[400px] lg:max-w-[420px]">
              {/* Window Buttons */}
              <div className="flex gap-2 mb-4">
                <div className="w-4 h-4 rounded-full bg-secondary" />
                <div className="w-4 h-4 rounded-full bg-yellow" />
                <div className="w-4 h-4 rounded-full bg-primary" />
              </div>
              
              <div className="font-mono text-sm">
                <p className="text-muted-foreground mb-2">agency.ts</p>
                <pre className="text-primary">{`const agency = {
  name: 'Digital Agency',
  services: ['web', 'marketing'],
  growth: true
};`}</pre>
                <p className="mt-4 text-accent font-semibold">
                  services.init() // Let&apos;s launch your growth
                </p>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-secondary border-4 border-foreground" />
              <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-accent border-4 border-foreground" />
            </div>
          </div>
        </div>
      </div>

      {/* Marquee - original animated strip */}
      <div className="bg-foreground text-background py-3 sm:py-4 border-y-2 sm:border-y-4 border-primary overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-base sm:text-lg lg:text-xl font-bold mx-4 sm:mx-6 lg:mx-8">
              <span className="text-primary">★</span> WEB DEVELOPMENT{" "}
              <span className="text-secondary">★</span> DIGITAL MARKETING{" "}
              <span className="text-accent">★</span> SEO{" "}
              <span className="text-yellow">★</span> GROWTH{" "}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
