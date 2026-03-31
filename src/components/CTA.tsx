import { motion } from "framer-motion";
import { Phone, MessageCircle, Shield, Clock, CheckCircle } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
      {/* Premium Ambient Gradients */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-primary/20 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-secondary/20 blur-[130px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          {/* Main CTA Box */}
          <div className="glass-card bg-card/60 border-primary/20 shadow-glow p-8 md:p-16 relative overflow-hidden text-center rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 opacity-50 pointer-events-none" />
            
            <div className="relative z-10">
              <span className="inline-block px-4 py-1.5 mb-8 bg-secondary/10 text-secondary border border-secondary/20 font-semibold uppercase tracking-wider text-xs rounded-full">
                Limited Time Offer
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Ready to grow your{" "}
                <span className="text-gradient-indigo">business?</span>
              </h2>
              <p className="text-lg text-muted-foreground bg-card-foreground/5 max-w-2xl mx-auto mb-10 leading-relaxed">
                Let's discuss how we can help you build a powerful online presence and drive real business growth. Book your free consultation today.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
                <a
                  href="tel:+918287391530"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl glow-hover shadow-glow-indigo transition-all"
                >
                  <Phone className="w-5 h-5" />
                  <span>Book Free Call</span>
                </a>
                <a
                  href="https://wa.me/918920183166"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-card text-foreground border border-border hover:bg-muted font-semibold rounded-xl transition-all shadow-soft"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Connect on WhatsApp</span>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl mx-auto items-center justify-items-center pt-8 border-t border-border">
                <div className="flex items-center gap-2 text-foreground/80">
                  <Shield className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">100% Secure</span>
                </div>
                <div className="flex items-center gap-2 text-foreground/80">
                  <Clock className="w-4 h-4 text-secondary" />
                  <span className="text-sm font-medium">30-min Consult</span>
                </div>
                <div className="flex items-center gap-2 text-foreground/80">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">No Obligation</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
