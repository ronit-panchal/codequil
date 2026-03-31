import { motion } from "framer-motion";
import { ExternalLink, MessageCircle } from "lucide-react";

const projects = [
  {
    title: "Forqi-ai For Restaurants",
    category: "Website + Marketing",
    description:
      "Complete digital solution for restaurants including website development, online ordering system, and digital marketing strategies.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
    url: "https://forqai.in/",
  },
  {
    title: "MaxEstate 128",
    category: "Real Estate",
    description:
      "Modern real estate landing page showcasing premium properties with elegant design and seamless user experience.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    url: "https://maxestate128.net/",
  },
  {
    title: "Portfolio Website",
    category: "Website + Marketing",
    description:
      "Professional portfolio website showcasing skills, projects, and achievements with integrated marketing strategies.",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
    url: "https://nakuljangra.netlify.app/",
  },
  {
    title: "ANG Homes",
    category: "Real Estate Website",
    description:
      "Complete website development for ANG Homes Private Limited - professional design showcasing properties and excellence.",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
    url: "https://www.anghomes.in/",
  },
];

const Portfolio = () => {
  return (
    <section
      id="portfolio"
      className="py-20 lg:py-32 bg-background relative overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-primary bg-primary/10 border border-primary/20 rounded-full">
            Our Work
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Projects that <br />
            <span className="text-gradient-indigo">speak results.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of our finest work. Real projects, real results, real business impact.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20 lg:px-8">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-[16/10] bg-muted/20 border border-border cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                <div className="absolute inset-0 p-5 sm:p-6 md:p-8 flex flex-col justify-end translate-y-0 md:translate-y-6 md:group-hover:translate-y-0 transition-transform duration-300">
                  <div className="bg-primary/20 backdrop-blur-md text-primary w-fit px-2.5 py-1 md:px-3 md:py-1 text-[10px] md:text-xs font-semibold rounded-full mb-2 md:mb-4 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {project.category}
                  </div>

                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 md:mb-3 text-foreground leading-tight">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm md:text-base text-muted-foreground line-clamp-2 md:line-clamp-none mb-4 md:mb-6 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 delay-150">
                    {project.description}
                  </p>

                  <div className="opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 delay-200">
                    <span className="inline-flex items-center gap-2 text-sm md:text-base font-semibold text-primary">
                      Visit Website
                      <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4 md:group-hover:-translate-y-0.5 md:group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </motion.div>
            </a>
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
            href="https://wa.me/918920183166?text=Hi%2C%20I%20would%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 glass-card bg-secondary/10 border-secondary/20 hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 font-semibold"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Connect on WhatsApp</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;