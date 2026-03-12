import { motion } from "framer-motion";
import { Globe, TrendingUp, Package, Check, ArrowRight, PenTool, Palette, Wrench, Phone } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description: "Custom websites that convert visitors into customers. Fast, responsive, and SEO-optimized.",
    features: ["Modern Web Design", "Business & Portfolio Sites", "Google Sheets Integration", "WhatsApp Integration"],
    color: "primary",
    shadowClass: "shadow-lime",
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20Website%20Development%20services.",
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    description: "Intuitive, user-centered interfaces that keep your visitors engaged and delighted.",
    features: ["Wireframing & Prototyping", "User Journey Mapping", "Mobile-First Layouts", "Conversion-Focused Design"],
    color: "secondary",
    shadowClass: "shadow-magenta",
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20UI%2FUX%20Design%20services.",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    description: "Branding and visual assets that make your business look professional and memorable.",
    features: ["Logo & Branding", "Social Media Creatives", "Pitch Decks & PDFs", "Custom Illustrations"],
    color: "accent",
    shadowClass: "shadow-cyan",
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20Graphic%20Design%20services.",
  },
  {
    icon: TrendingUp,
    title: "Performance Marketing",
    description: "Data-driven marketing strategies that deliver measurable results and real business growth.",
    features: ["Search Engine Optimization", "Social Media Marketing", "Google & Meta Ads", "Content Strategy"],
    color: "secondary",
    shadowClass: "shadow-magenta",
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20Digital%20Marketing%20services.",
  },
  {
    icon: Wrench,
    title: "Website Maintenance",
    description: "Ongoing care, updates, and security so your website always runs smoothly.",
    features: ["Regular Backups", "Security Monitoring", "Content & Plugin Updates", "Performance Optimization"],
    color: "primary",
    shadowClass: "shadow-lime",
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20Website%20Maintenance%20services.",
  },
  {
    icon: Package,
    title: "Complete Growth Package",
    description: "Get both website and marketing services bundled together for maximum impact.",
    features: ["Website + Marketing", "Monthly Optimization", "Priority Support", "Performance Reports"],
    color: "accent",
    shadowClass: "shadow-cyan",
    popular: true,
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20the%20Complete%20Growth%20Package.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-muted relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid opacity-50" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 mb-3 sm:mb-4 bg-accent text-accent-foreground font-mono font-bold uppercase text-xs sm:text-sm border-2 sm:border-4 border-foreground">
            Our Services
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4">
            Choose What Works for{" "}
            <span className="text-gradient-hot">Your Business</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
            Whether you need a stunning website, powerful marketing, or both—we've got you covered with flexible service options.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12 md:mb-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-card border-2 sm:border-4 border-foreground ${service.shadowClass} hover-brutal p-4 sm:p-6 md:p-8`}
            >
              {service.popular && (
                <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 px-2 py-0.5 sm:px-4 sm:py-1 bg-secondary text-secondary-foreground font-bold text-xs sm:text-sm uppercase border-2 sm:border-4 border-foreground rotate-6">
                  Most Popular
                </div>
              )}

              <div className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mb-4 sm:mb-6 flex items-center justify-center bg-${service.color} border-2 sm:border-4 border-foreground`}>
                <service.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
              </div>

              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3">{service.title}</h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">{service.description}</p>

              <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 md:mb-8">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 sm:gap-3">
                    <div className={`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 flex shrink-0 items-center justify-center bg-${service.color} border-2 border-foreground`}>
                      <Check className="w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4" />
                    </div>
                    <span className="font-medium text-sm sm:text-base">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={service.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 w-full justify-center px-4 py-3 sm:px-6 sm:py-4 bg-${service.color} text-${service.color}-foreground font-bold uppercase tracking-wider text-sm sm:text-base border-2 sm:border-4 border-foreground hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all`}
              >
                Get Started
                <ArrowRight size={18} />
              </a>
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
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">
              Not sure what you need?
            </h3>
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

export default Services;
