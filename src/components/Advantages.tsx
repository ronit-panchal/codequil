import { motion } from "framer-motion";
import { Cpu, Target, Wallet, Headphones, Settings, Zap } from "lucide-react";

const advantages = [
  {
    icon: Cpu,
    stat: "10+",
    label: "Technologies",
    title: "Tech-Focused Team",
    description: "Expert developers using the latest technologies to build modern, scalable solutions.",
  },
  {
    icon: Target,
    stat: "3x",
    label: "Avg. ROI",
    title: "Result-Driven Marketing",
    description: "Data-backed strategies that deliver measurable ROI and real business growth.",
  },
  {
    icon: Wallet,
    stat: "40%",
    label: "Cost Savings",
    title: "Affordable Pricing",
    description: "Premium quality at competitive prices. No hidden fees, transparent pricing.",
  },
  {
    icon: Headphones,
    stat: "24/7",
    label: "Availability",
    title: "Dedicated Support",
    description: "24/7 support team ready to help you succeed. We're always just a message away.",
  },
  {
    icon: Settings,
    stat: "100%",
    label: "Customized",
    title: "Custom Solutions",
    description: "Tailored strategies and designs that perfectly match your brand and goals.",
  },
  {
    icon: Zap,
    stat: "2x",
    label: "Faster",
    title: "Fast Delivery",
    description: "Quick turnaround without compromising quality. Launch your project on time.",
  },
];

const techStack = ["React", "Node.js", "TypeScript", "AWS", "SEO", "Analytics"];

const Advantages = () => {
  return (
    <section id="why-us" className="py-20 lg:py-32 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-primary bg-primary/10 border border-primary/20 rounded-full">
            Our Advantages
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Built different,{" "}
            <span className="text-gradient-teal">delivers better.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We combine technical excellence with creative innovation to deliver results that exceed expectations.
          </p>
        </motion.div>

        {/* Advantages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {advantages.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 md:p-8 glow-hover"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 text-primary rounded-xl shrink-0">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-2xl font-bold text-foreground">{item.stat}</span>
                    <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">{item.label}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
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
        className="glass-panel py-6"
      >
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 mx-4">
              {techStack.map((tech, j) => (
                <span
                  key={j}
                  className="px-6 py-2 bg-background/50 border border-border text-foreground font-semibold uppercase tracking-wider text-sm rounded-full"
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
