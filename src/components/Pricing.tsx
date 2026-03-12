import { motion } from "framer-motion";
import { Check, Star, Phone } from "lucide-react";

const plans = [
  {
    name: "Website Only",
    tagline: "Establish Your Presence",
    description: "Professional website development to build a strong digital foundation.",
    features: [
      "Custom Website Design",
      "Mobile Responsive",
      "Fast Loading Speed",
      "SEO Friendly Structure",
      "Contact Form Integration",
      "Social Media Links",
      "2 weeks delivery",
    ],
    color: "bg-primary",
    borderColor: "border-primary",
    shadowClass: "shadow-lime",
    ctaText: "Start Your Project",
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20the%20Website%20Only%20package.",
  },
  {
    name: "Performance Marketing",
    tagline: "Accelerate Your Traffic",
    description: "Strategic marketing to drive qualified leads and increase visibility.",
    features: [
      "Social Media Management",
      "Google Ads Setup",
      "Targeted Audience Reach",
      "Content Strategy",
      "Monthly Analytics",
      "Brand Awareness",
    ],
    color: "bg-secondary",
    borderColor: "border-secondary",
    shadowClass: "shadow-magenta",
    ctaText: "Boost Your Traffic",
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20the%20Performance%20Marketing%20package.",
  },
  {
    name: "Complete Package",
    tagline: "Dominate Your Market",
    description: "A comprehensive website + marketing solution for maximum impact.",
    features: [
      "Everything in Launch",
      "Everything in Growth",
      "Priority Support",
      "Dedicated Manager",
      "Conversion Optimization",
      "Quarterly Strategy Review",
      "Priority delivery",
    ],
    color: "bg-accent",
    borderColor: "border-accent",
    shadowClass: "shadow-cyan",
    popular: true,
    ctaText: "Partner With Us",
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20the%20Complete%20Package.",
  },
];

const Pricing = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-muted relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-grid opacity-50" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 mb-3 sm:mb-4 bg-yellow text-foreground font-mono font-bold uppercase text-xs sm:text-sm border-2 sm:border-4 border-foreground">
            Our Solutions
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4">
            Choose Your Path to{" "}
            <span className="text-gradient-funky">Success</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
            Whether you're just starting out or ready to scale, we have the right strategy for your business goals.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12 md:mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`relative bg-card border-2 sm:border-4 border-foreground ${plan.shadowClass} hover-brutal`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 sm:-top-5 px-4 py-1 sm:px-6 sm:py-2 bg-secondary text-secondary-foreground font-bold uppercase text-xs sm:text-sm border-2 sm:border-4 border-foreground flex items-center gap-1.5 sm:gap-2">
                  <Star className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" />
                  Most Popular
                </div>
              )}

              <div className={`${plan.color} p-4 sm:p-5 md:p-6 border-b-2 sm:border-b-4 border-foreground`}>
                <p className="font-mono text-xs sm:text-sm uppercase mb-0.5 sm:mb-1">{plan.tagline}</p>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold">{plan.name}</h3>
              </div>

              <div className="p-4 sm:p-5 md:p-6">
                <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6">{plan.description}</p>

                <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 md:mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 sm:gap-3">
                      <div className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${plan.color} flex items-center justify-center border-2 border-foreground`}>
                        <Check className="w-2 h-2 sm:w-3 sm:h-3" />
                      </div>
                      <span className="text-xs sm:text-sm font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full text-center px-4 py-3 sm:px-6 sm:py-4 ${plan.color} font-bold uppercase tracking-wider text-sm sm:text-base border-2 sm:border-4 border-foreground hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all`}
                >
                  {plan.ctaText}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-foreground text-background p-4 sm:p-6 md:p-8 border-2 sm:border-4 border-foreground flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6"
        >
          <div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">Not sure what you need?</h3>
            <p className="text-muted text-sm sm:text-base">Let's have a chat.</p>
          </div>
          <a
            href="tel:+918287391530"
            className="inline-flex items-center gap-2 px-5 py-3 sm:px-8 sm:py-4 bg-primary text-primary-foreground font-bold uppercase tracking-wider text-sm sm:text-base border-2 sm:border-4 border-background hover-brutal"
          >
            <Phone className="w-5 h-5" />
            Book a Free Strategy Call
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
