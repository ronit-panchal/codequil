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
    color: "bg-primary/10 text-primary border-primary/20",
    buttonColor: "bg-card border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary",
    ctaText: "Start Your Project",
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20the%20Website%20Only%20package.",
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
    color: "bg-primary/20 text-primary border-primary/30",
    buttonColor: "bg-primary text-primary-foreground shadow-glow-indigo",
    popular: true,
    ctaText: "Partner With Us",
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20the%20Complete%20Package.",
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
    color: "bg-secondary/10 text-secondary border-secondary/20",
    buttonColor: "bg-card border-border text-foreground hover:bg-secondary hover:text-secondary-foreground hover:border-secondary",
    ctaText: "Boost Your Traffic",
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20the%20Performance%20Marketing%20package.",
  },
];

const Pricing = () => {
  return (
    <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-dots-subtle opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-6 bg-primary/10 text-primary font-medium text-sm border border-primary/20 rounded-full">
            Our Solutions
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Choose your path to{" "}
            <span className="text-gradient-indigo">success.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you're just starting out or ready to scale, we have the right strategy for your business goals.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20 max-w-6xl mx-auto items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card p-8 lg:p-10 relative flex flex-col h-full glow-hover ${plan.popular ? 'lg:-my-6 border-primary/30 shadow-glow' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground font-semibold uppercase text-xs rounded-full shadow-glow-indigo flex items-center gap-1.5 whitespace-nowrap">
                  <Star className="w-3 h-3" fill="currentColor" />
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border mb-4 ${plan.color}`}>
                  {plan.tagline}
                </span>
                <h3 className="text-2xl font-bold mb-3">{plan.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{plan.description}</p>
              </div>

              <div className="flex-1">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 shrink-0 bg-primary/10 text-primary rounded-full flex items-center justify-center mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-sm font-medium text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={plan.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full text-center px-6 py-4 rounded-xl font-semibold border transition-all duration-300 mt-auto flex items-center justify-center gap-2 ${plan.buttonColor}`}
              >
                {plan.ctaText}
              </a>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card bg-secondary/10 border-secondary/20 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl mx-auto rounded-3xl"
        >
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-bold mb-2">Not sure what you need?</h3>
            <p className="text-muted-foreground text-lg">Let's have a chat.</p>
          </div>
          <a
            href="tel:+918287391530"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl glow-hover whitespace-nowrap"
          >
            <Phone className="w-5 h-5" />
            <span>Book a Free Strategy Call</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
