import { motion } from "framer-motion";
import { MessageSquare, Map, Palette, Rocket, TrendingUp, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Requirement Discussion",
    description: "We start by understanding your business, goals, and vision through a detailed consultation.",
    color: "bg-primary",
  },
  {
    number: "02",
    icon: Map,
    title: "Planning & Strategy",
    description: "Our team creates a comprehensive plan and strategy tailored to your specific needs.",
    color: "bg-secondary",
  },
  {
    number: "03",
    icon: Palette,
    title: "Design & Development",
    description: "We bring your vision to life with stunning designs and robust development.",
    color: "bg-accent",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch",
    description: "Your project goes live with thorough testing and seamless deployment.",
    color: "bg-yellow",
  },
  {
    number: "05",
    icon: TrendingUp,
    title: "Marketing & Growth",
    description: "We implement marketing strategies to drive traffic, leads, and business growth.",
    color: "bg-primary",
  },
];

const Process = () => {
  return (
    <section id="process" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 mb-3 sm:mb-4 bg-secondary text-secondary-foreground font-mono font-bold uppercase text-xs sm:text-sm border-2 sm:border-4 border-foreground">
            workflow.execute()
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4">
            From Idea to{" "}
            <span className="text-gradient-hot">Success</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
            A proven 5-step process that transforms your vision into a thriving digital presence.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-foreground -translate-y-1/2" />

          <div className="grid lg:grid-cols-5 gap-4 sm:gap-5 md:gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                {/* Step Card */}
                <div className={`bg-card border-2 sm:border-4 border-foreground p-4 sm:p-5 md:p-6 relative z-10 hover-brutal h-full`}>
                  {/* Number Badge */}
                  <div className={`absolute -top-3 -left-3 sm:-top-4 sm:-left-4 ${step.color} px-2 py-0.5 sm:px-3 sm:py-1 font-mono font-bold text-lg sm:text-xl md:text-2xl border-2 sm:border-4 border-foreground`}>
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className={`${step.color} w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 flex items-center justify-center border-2 sm:border-4 border-foreground mt-3 sm:mt-4 mb-3 sm:mb-4`}>
                    <step.icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
                  </div>

                  <h3 className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm">{step.description}</p>
                </div>

                {/* Arrow */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 transform -translate-y-1/2 z-20">
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="bg-background p-1"
                    >
                      <ArrowRight className="w-6 h-6 text-foreground" />
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Status Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 sm:mt-12 md:mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 sm:gap-4 px-4 py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-4 bg-foreground text-background border-2 sm:border-4 border-foreground">
            <motion.div
              className="w-3 h-3 rounded-full bg-primary"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="font-mono font-bold text-sm sm:text-base">Status: Ready to start your project</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
