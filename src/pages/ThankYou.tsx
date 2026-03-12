import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CheckCircle2, Phone, Home, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";

const ThankYou = () => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="h-dvh min-h-screen flex flex-col overflow-hidden bg-background">
      <Navbar />
      <section className="flex-1 flex items-center justify-center px-4 sm:px-6 py-6 sm:py-10 relative min-h-0">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 bg-dots opacity-10" />

        <div className="container mx-auto relative z-10 max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center bg-card border-2 sm:border-4 border-foreground shadow-brutal p-6 sm:p-8 md:p-10 relative"
          >
            {/* Decorative corner accents - inside card */}
            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 w-4 h-4 sm:w-5 sm:h-5 border-l-2 border-t-2 sm:border-l-4 sm:border-t-4 border-primary" aria-hidden />
            <div className="absolute top-2 right-2 sm:top-3 sm:right-3 w-4 h-4 sm:w-5 sm:h-5 border-r-2 border-t-2 sm:border-r-4 sm:border-t-4 border-secondary" aria-hidden />
            <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 w-4 h-4 sm:w-5 sm:h-5 border-l-2 border-b-2 sm:border-l-4 sm:border-b-4 border-accent" aria-hidden />
            <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 w-4 h-4 sm:w-5 sm:h-5 border-r-2 border-b-2 sm:border-r-4 sm:border-b-4 border-primary" aria-hidden />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 20 }}
              className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 mb-4 sm:mb-6 bg-primary border-4 border-foreground shadow-brutal"
            >
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-primary-foreground" strokeWidth={2.5} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 mb-4 bg-secondary/20 border-2 border-foreground"
            >
              <Sparkles className="w-4 h-4 text-secondary" />
              <span className="font-mono font-bold uppercase text-xs">Success</span>
            </motion.div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              Thank <span className="text-gradient-hot">You!</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
              Your message has been received. We&apos;ll get back to you within 24 hours.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 bg-primary text-primary-foreground font-bold uppercase tracking-wider text-sm border-4 border-foreground shadow-brutal hover-brutal transition-all"
              >
                <Home className="w-4 h-4 sm:w-5 sm:h-5" />
                Back to Home
              </Link>
              <a
                href="tel:+918287391530"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 bg-secondary text-secondary-foreground font-bold uppercase tracking-wider text-sm border-4 border-foreground shadow-brutal hover-brutal transition-all"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                Call Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Minimal footer bar - no scroll */}
      <div className="shrink-0 py-4 px-4 border-t-2 border-foreground bg-muted/50">
        <p className="text-center text-xs sm:text-sm text-muted-foreground font-mono">
          © {new Date().getFullYear()} GrowthScale
        </p>
      </div>
    </div>
  );
};

export default ThankYou;
