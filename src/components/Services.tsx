import { motion } from "framer-motion";
import { Globe, TrendingUp, Package, Check, ArrowRight, PenTool, Palette, Wrench, Phone } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description: "Custom websites that convert visitors into customers. Fast, responsive, and SEO-optimized.",
    features: ["Modern Web Design", "Business & Portfolio Sites", "Google Sheets Integration", "WhatsApp Integration"],
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20Website%20Development%20services.",
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    description: "Intuitive, user-centered interfaces that keep your visitors engaged and delighted.",
    features: ["Wireframing & Prototyping", "User Journey Mapping", "Mobile-First Layouts", "Conversion-Focused Design"],
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20UI%2FUX%20Design%20services.",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    description: "Branding and visual assets that make your business look professional and memorable.",
    features: ["Logo & Branding", "Social Media Creatives", "Pitch Decks & PDFs", "Custom Illustrations"],
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20Graphic%20Design%20services.",
  },
  {
    icon: TrendingUp,
    title: "Performance Marketing",
    description: "Data-driven marketing strategies that deliver measurable results and real business growth.",
    features: ["Search Engine Optimization", "Social Media Marketing", "Google & Meta Ads", "Content Strategy"],
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20Digital%20Marketing%20services.",
  },
  {
    icon: Wrench,
    title: "Website Maintenance",
    description: "Ongoing care, updates, and security so your website always runs smoothly.",
    features: ["Regular Backups", "Security Monitoring", "Content & Plugin Updates", "Performance Optimization"],
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20Website%20Maintenance%20services.",
  },
  {
    icon: Package,
    title: "Complete Growth Package",
    description: "Get both website and marketing services bundled together for maximum impact.",
    features: ["Website + Marketing", "Monthly Optimization", "Priority Support", "Performance Reports"],
    popular: true,
    whatsappLink: "https://wa.me/918920183166?text=Hi%2C%20I%20am%20interested%20in%20the%20Complete%20Growth%20Package.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-32 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-dots-subtle opacity-50" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-primary bg-primary/10 border border-primary/20 rounded-full">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Everything you need <br />
            <span className="text-gradient-indigo">to grow online.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From sleek, high-conversion websites to data-driven marketing campaigns, we provide end-to-end digital solutions.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-6 sm:p-8 glass-card glow-hover group"
            >
              {service.popular && (
                <div className="absolute -top-4 right-6 px-3 py-1 bg-primary text-primary-foreground font-semibold text-[10px] sm:text-xs uppercase tracking-wider rounded-full shadow-glow-indigo z-10">
                  Most Popular
                </div>
              )}

              <div className="w-12 h-12 sm:w-14 sm:h-14 mb-6 sm:mb-8 flex items-center justify-center bg-primary/10 text-primary rounded-xl sm:rounded-2xl group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{service.title}</h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-secondary shrink-0" />
                    <span className="font-medium text-sm text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={service.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 w-full justify-center px-6 py-4 bg-card hover:bg-muted text-foreground font-semibold rounded-lg border border-border shadow-soft transition-all group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary"
              >
                <span>Get Started</span>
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
          className="glass-card p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5" />
          <div className="relative z-10 text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-bold mb-2">
              Not sure which service fits?
            </h3>
            <p className="text-muted-foreground text-lg">
              Book a strategy call and we'll point you in the right direction.
            </p>
          </div>
          <a
            href="tel:+918287391530"
            className="relative z-10 inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg glow-hover whitespace-nowrap"
          >
            <Phone className="w-5 h-5" />
            <span>Book Free Strategy Call</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
