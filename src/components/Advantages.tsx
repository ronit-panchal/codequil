import { motion } from "framer-motion";
import { Cpu, Target, Wallet, Headphones, Settings, Zap } from "lucide-react";

const advantages = [
  {
    icon: Cpu,
    stat: "10+",
    label: "Technologies",
    title: "Tech-Focused Team",
    description: "Expert developers using the latest technologies to build modern, scalable solutions.",
    color: "bg-primary",
  },
  {
    icon: Target,
    stat: "3x",
    label: "Avg. ROI",
    title: "Result-Driven Marketing",
    description: "Data-backed strategies that deliver measurable ROI and real business growth.",
    color: "bg-secondary",
  },
  {
    icon: Wallet,
    stat: "40%",
    label: "Cost Savings",
    title: "Affordable Pricing",
    description: "Premium quality at competitive prices. No hidden fees, transparent pricing.",
    color: "bg-accent",
  },
  {
    icon: Headphones,
    stat: "24/7",
    label: "Availability",
    title: "Dedicated Support",
    description: "24/7 support team ready to help you succeed. We're always just a message away.",
    color: "bg-yellow",
  },
  {
    icon: Settings,
    stat: "100%",
    label: "Customized",
    title: "Custom Solutions",
    description: "Tailored strategies and designs that perfectly match your brand and goals.",
    color: "bg-primary",
  },
  {
    icon: Zap,
    stat: "2x",
    label: "Faster",
    title: "Fast Delivery",
    description: "Quick turnaround without compromising quality. Launch your project on time.",
    color: "bg-secondary",
  },
];

const techStack = ["React", "Node.js", "TypeScript", "AWS", "SEO", "Analytics"];

const Advantages = () => {
  return (
    <section id="why-us" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-foreground text-background relative overflow-hidden">
      {/* Binary Pattern */}
      <div className="absolute inset-0 opacity-10 font-mono text-xs leading-none overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div key={i} className="whitespace-nowrap">
            {[...Array(100)].map((_, j) => (
              <span key={j}>{Math.random() > 0.5 ? "1" : "0"}</span>
            ))}
          </div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 mb-3 sm:mb-4 bg-primary text-primary-foreground font-mono font-bold uppercase text-xs sm:text-sm border-2 sm:border-4 border-background">
            advantages.map()
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4">
            Built Different,{" "}
            <span className="text-primary">Delivers Better</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted max-w-2xl mx-auto">
            We combine technical excellence with creative innovation to deliver results that exceed expectations.
          </p>
        </motion.div>

        {/* Advantages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-12 md:mb-16">
          {advantages.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-background text-foreground p-4 sm:p-5 md:p-6 border-2 sm:border-4 border-background hover:border-primary transition-colors"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className={`${item.color} p-2 sm:p-3 border-2 sm:border-4 border-foreground shrink-0`}>
                  <item.icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-1.5 sm:gap-2 mb-0.5 sm:mb-1">
                    <span className="text-xl sm:text-2xl md:text-3xl font-bold text-gradient-funky">{item.stat}</span>
                    <span className="text-xs sm:text-sm font-mono text-muted-foreground">{item.label}</span>
                  </div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm sm:text-base">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Tech Stack Marquee - full width */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-background text-foreground border-2 sm:border-4 border-background overflow-hidden py-3 sm:py-4"
      >
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center gap-4 sm:gap-6 md:gap-8 mx-4 sm:mx-6 md:mx-8">
              {techStack.map((tech, j) => (
                <span
                  key={j}
                  className="px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-2 font-mono font-bold uppercase text-sm sm:text-base md:text-lg border-2 sm:border-4 border-foreground hover:bg-primary transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Advantages;
