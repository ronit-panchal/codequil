import { motion } from "framer-motion";
import { Phone, ArrowRight, Sparkles } from "lucide-react";

const stats = [
  { value: "150+", label: "Projects Deployed" },
  { value: "98%", label: "Uptime SLA" },
  { value: "5+", label: "Years Experience" },
];

const Hero = () => {
  return (
    <section className="min-h-screen pt-20 sm:pt-24 md:pt-32 pb-16 bg-background relative overflow-hidden flex flex-col justify-center">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-grid-subtle opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full point-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl mb-16">
        <div className="grid xl:grid-cols-2 gap-12 xl:gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 sm:space-y-8"
          >

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-foreground">
              Build your digital <br className="hidden sm:block" />
              <span className="text-gradient-indigo">presence.</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-lg leading-relaxed">
              From stunning websites to powerful marketing strategies. 
              Get custom websites, SEO, social media marketing, or the complete package.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+918287391530"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg glow-hover transition-all"
              >
                <Phone size={18} />
                <span>Get Free Consultation</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-card hover:bg-muted text-foreground font-semibold rounded-lg border border-border shadow-soft transition-all"
              >
                <span>View Services</span>
                <ArrowRight size={18} />
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-border/50">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col gap-1">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient-teal">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground font-medium uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Sleek Terminal */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden xl:flex xl:justify-end"
          >
            <div className="glass-card w-full max-w-[500px] overflow-hidden">
              {/* Window Header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-background/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-secondary/80" />
                </div>
                <div className="ml-4 text-xs font-mono text-muted-foreground">agency.config.ts</div>
              </div>
              
              {/* Window Body */}
              <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto bg-background/30">
                <pre>
                  <code className="text-muted-foreground">
                    <span className="text-primary mr-2">const</span>agency = {"{"}
                    {"\n  "}name: <span className="text-secondary">'Codequil'</span>,
                    {"\n  "}services: [
                    {"\n    "}<span className="text-secondary">'web_development'</span>,
                    {"\n    "}<span className="text-secondary">'digital_marketing'</span>,
                    {"\n  "}],
                    {"\n  "}quality: <span className="text-primary">true</span>,
                    {"\n  "}initGrowth: () <span className="text-primary">{'=>'}</span> {"{"}
                    {"\n    "}<span className="text-primary">return</span> <span className="text-foreground">launch</span>()
                    {"\n  "}{"}"}
                    {"\n"}{"}"};
                  </code>
                </pre>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Sleek Marquee */}
      <div className="border-y border-border bg-background/50 overflow-hidden py-4 backdrop-blur-sm mt-auto">
        <motion.div
          className="flex whitespace-nowrap items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...Array(12)].map((_, i) => (
            <div key={i} className="flex items-center text-sm font-semibold tracking-widest uppercase text-muted-foreground">
              <span className="mx-8 text-primary/50 text-xs">◆</span> 
              WEB DEVELOPMENT 
              <span className="mx-8 text-secondary/50 text-xs">◆</span> 
              DIGITAL MARKETING 
              <span className="mx-8 text-primary/50 text-xs">◆</span> 
              SEO 
              <span className="mx-8 text-secondary/50 text-xs">◆</span> 
              GROWTH 
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
