import { motion } from "framer-motion";
import { ExternalLink, MessageCircle } from "lucide-react";

const projects = [
  {
    title: "Forqi-ai For Restaurants",
    category: "Website + Marketing",
    description: "Complete digital solution for restaurants including website development, online ordering system, and digital marketing strategies to boost customer engagement and sales.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
    color: "bg-primary",
  },
  {
    title: "MaxEstate 128",
    category: "Real Estate",
    description: "Modern real estate landing page showcasing premium properties with elegant design and seamless user experience.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    color: "bg-secondary",
  },
  {
    title: "Portfolio Website",
    category: "Website + Marketing",
    description: "Professional portfolio website showcasing skills, projects, and achievements with integrated marketing strategies for maximum visibility and engagement.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
    color: "bg-accent",
  },
  {
    title: "ANG Homes",
    category: "Real Estate Website",
    description: "Complete website development for ANG Homes Private Limited - a leading real estate company in Noida & NCR. Professional design showcasing services, properties, and 13+ years of excellence.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
    color: "bg-yellow",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 mb-3 sm:mb-4 bg-primary text-primary-foreground font-mono font-bold uppercase text-xs sm:text-sm border-2 sm:border-4 border-foreground">
            Our Work
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4">
            Projects That Speak{" "}
            <span className="text-gradient-hot">Results</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of our finest work. Real projects, real results, real business impact.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-card border-2 sm:border-4 border-foreground shadow-brutal hover-brutal overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden border-b-2 sm:border-b-4 border-foreground">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className={`absolute top-2 left-2 sm:top-4 sm:left-4 ${project.color} px-2 py-0.5 sm:px-4 sm:py-1 font-mono font-bold text-xs sm:text-sm uppercase border-2 sm:border-4 border-foreground`}>
                  {project.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-5 md:p-6">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3">{project.title}</h3>
                <p className="text-muted-foreground text-sm sm:text-base mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-none">{project.description}</p>
                <button className="inline-flex items-center gap-1.5 sm:gap-2 font-bold uppercase text-xs sm:text-sm hover:text-primary transition-colors">
                  View Project
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>

              {/* Decorative Corner */}
              <div className={`absolute bottom-0 right-0 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 ${project.color} border-t-2 border-l-2 sm:border-t-4 sm:border-l-4 border-foreground`} />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="https://wa.me/918920183166?text=Hi%2C%20I%20would%20like%20to%20discuss%20a%20project%20with%20GrowthScale%20and%20get%20a%20quote."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 sm:gap-3 px-5 py-3 sm:px-8 sm:py-4 bg-secondary text-secondary-foreground font-bold uppercase tracking-wider text-sm sm:text-base border-2 sm:border-4 border-foreground shadow-brutal hover-brutal"
          >
            <MessageCircle className="w-5 h-5" />
            Connect on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
