import { motion } from "framer-motion";
import { MessageSquare, Map, Palette, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Requirement Discussion",
    description: "We start by understanding your business, goals, and vision through a detailed consultation.",
  },
  {
    number: "02",
    icon: Map,
    title: "Planning & Strategy",
    description: "Our team creates a comprehensive plan and strategy tailored to your specific needs.",
  },
  {
    number: "03",
    icon: Palette,
    title: "Design & Development",
    description: "We bring your vision to life with stunning designs and robust development.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch",
    description: "Your project goes live with thorough testing and seamless deployment.",
  },
  {
    number: "05",
    icon: TrendingUp,
    title: "Marketing & Growth",
    description: "We implement marketing strategies to drive traffic, leads, and business growth.",
  },
];

const Process = () => {
  return (
    <section id="process" className="py-20 lg:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-dots-subtle opacity-50 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-primary bg-primary/10 border border-primary/20 rounded-full">
            Our Process
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            From Idea to <br />
            <span className="text-gradient-indigo">Launch.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A proven 5-step process that transforms your vision into a thriving digital presence.
          </p>
        </motion.div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Horizontal Connection Line */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-[1px] bg-border z-0" />

          <div className="grid lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative text-center flex flex-col items-center"
              >
                {/* Number Indicator */}
                <div className="text-4xl font-heading font-bold text-border text-transparent bg-clip-text bg-gradient-to-b from-foreground/10 to-transparent mb-4">
                  {step.number}
                </div>

                {/* Icon Circle */}
                <div className="w-16 h-16 rounded-full glass-card flex items-center justify-center mb-8 relative group cursor-default">
                  <div className="absolute inset-0 rounded-full bg-primary/5 group-hover:bg-primary/20 transition-colors duration-300" />
                  <step.icon className="w-6 h-6 text-primary relative z-10" />
                </div>

                {/* Content */}
                <div className="glass-card p-6 w-full text-left glow-hover z-20 bg-card/50">
                  <h3 className="text-lg font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Status Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 glass-card rounded-full text-sm font-medium">
            <motion.div
              className="w-2.5 h-2.5 rounded-full bg-secondary shadow-glow-teal"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-foreground tracking-wide">Status: Ready to start your project</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
