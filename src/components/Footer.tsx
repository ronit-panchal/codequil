import { motion } from "framer-motion";
import { Globe, TrendingUp, Instagram, Twitter, MessageCircle } from "lucide-react";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-background pt-20 pb-10 border-t border-border relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="mb-6">
              <Logo className="text-2xl" />
            </div>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              Transform Your Digital Presence. Join leading businesses scaling with our premium design and expert strategies.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="flex items-center gap-3 text-lg font-bold mb-6 text-foreground">
              <Globe className="w-5 h-5 text-primary" />
              Web Development
            </h4>
            <p className="text-muted-foreground leading-relaxed">
              Modern, fast, and responsive websites built for conversion and designed for scale.
            </p>
          </div>

          <div>
            <h4 className="flex items-center gap-3 text-lg font-bold mb-6 text-foreground">
              <TrendingUp className="w-5 h-5 text-secondary" />
              Digital Marketing
            </h4>
            <p className="text-muted-foreground leading-relaxed">
              Targeted strategies, SEO, and paid campaigns designed to grow your reach and maximize ROI.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-muted-foreground text-sm font-medium tracking-wide">
            © {new Date().getFullYear()} Codequil. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/codequil/" className="p-2 text-muted-foreground hover:text-primary transition-colors bg-muted/20 hover:bg-primary/10 rounded-full" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://x.com/codequil" className="p-2 text-muted-foreground hover:text-primary transition-colors bg-muted/20 hover:bg-primary/10 rounded-full" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="https://wa.me/918920183166" className="p-2 text-muted-foreground hover:text-primary transition-colors bg-muted/20 hover:bg-primary/10 rounded-full" aria-label="WhatsApp">
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>

          {/* Decorative Elements */}
          <div className="flex items-center gap-6">
            <motion.div
              className="w-2 h-2 rounded-full bg-primary"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="w-2 h-2 rounded-full bg-secondary"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 1 }}
            />
            <motion.div
              className="w-2 h-2 rounded-full bg-primary"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 2 }}
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
