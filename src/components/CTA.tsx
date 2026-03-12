import { motion } from "framer-motion";
import { Phone, MessageCircle, Shield, Clock, CheckCircle } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-background relative overflow-hidden">
      {/* Floating Decorations */}
      <motion.div
        className="absolute top-20 left-20 w-24 h-24 bg-primary border-4 border-foreground rotate-45"
        animate={{ rotate: [45, 90, 45], y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-32 h-32 bg-secondary border-4 border-foreground rounded-full"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-40 right-40 w-16 h-16 bg-accent border-4 border-foreground"
        animate={{ rotate: [0, 180, 360] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {/* Main CTA Box */}
          <div className="bg-foreground text-background p-8 md:p-12 border-4 border-foreground shadow-lime">
            <div className="text-center mb-8">
              <span className="inline-block px-4 py-2 mb-4 bg-secondary text-secondary-foreground font-mono font-bold uppercase text-sm border-4 border-background animate-pulse">
                Limited Time Offer
              </span>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Ready to Grow Your Business{" "}
                <span className="text-primary">Online?</span>
              </h2>
              <p className="text-xl text-muted max-w-2xl mx-auto">
                Let's discuss how we can help you build a powerful online presence and drive real business growth. Book your free consultation today.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
              <a
                href="tel:+918287391530"
                className="inline-flex items-center gap-2 px-5 py-3 sm:px-8 sm:py-4 bg-primary text-primary-foreground font-bold uppercase tracking-wider text-sm sm:text-base border-2 sm:border-4 border-background hover-brutal w-full sm:w-auto justify-center"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                Book Free Call
              </a>
              <a
                href="https://wa.me/918920183166?text=Hi%2C%20I%20would%20like%20to%20view%20your%20portfolio%20and%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 sm:px-8 sm:py-4 bg-accent text-accent-foreground font-bold uppercase tracking-wider text-sm sm:text-base border-2 sm:border-4 border-background hover-brutal w-full sm:w-auto justify-center"
              >
                <MessageCircle className="w-5 h-5" />
                Connect on WhatsApp
              </a>
            </div>

            {/* Trust Badges - always 3 in one row */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 items-center justify-items-center">
              <div className="flex items-center gap-1 sm:gap-2 text-muted min-w-0 justify-center">
                <Shield className="w-3 h-3 sm:w-5 sm:h-5 text-primary shrink-0" />
                <span className="font-mono text-[10px] sm:text-sm whitespace-nowrap">100% Secure</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2 text-muted min-w-0 justify-center">
                <Clock className="w-3 h-3 sm:w-5 sm:h-5 text-accent shrink-0" />
                <span className="font-mono text-[10px] sm:text-sm whitespace-nowrap">30-min Consult</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2 text-muted min-w-0 justify-center">
                <CheckCircle className="w-3 h-3 sm:w-5 sm:h-5 text-secondary shrink-0" />
                <span className="font-mono text-[10px] sm:text-sm whitespace-nowrap">No Obligation</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
