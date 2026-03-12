import { motion } from "framer-motion";
import { Globe, TrendingUp } from "lucide-react";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-10 sm:py-12 md:py-16 border-t-2 sm:border-t-4 border-primary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 mb-8 sm:mb-10 md:mb-12">
          {/* Brand */}
          <div>
            <div className="mb-3 sm:mb-4">
              <Logo className="text-xl sm:text-2xl md:text-3xl" />
            </div>
            <p className="text-muted mb-6">
              Transform Your Digital Presence. Join hundreds of businesses scaling with our expert strategies.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="flex items-center gap-2 text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-4">
              <Globe className="w-5 h-5 text-primary" />
              Web Development
            </h4>
            <p className="text-muted">
              Modern, fast, and responsive websites built for conversion.
            </p>
          </div>

          <div>
            <h4 className="flex items-center gap-2 text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-4">
              <TrendingUp className="w-5 h-5 text-secondary" />
              Digital Marketing
            </h4>
            <p className="text-muted">
              Targeted strategies to grow your reach and ROI.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 border-t-2 border-muted">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted font-mono text-sm">
              © 2026 GrowthScale. All rights reserved.
            </p>

            {/* Decorative Elements */}
            <div className="flex items-center gap-4">
              <motion.div
                className="w-4 h-4 bg-primary"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="w-4 h-4 bg-secondary rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="w-4 h-4 bg-accent"
                animate={{ rotate: [0, 45, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
