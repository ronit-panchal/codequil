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
        <div className="absolute inset-0 bg-dots-subtle opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/20 blur-[130px] rounded-full pointer-events-none" />

        <div className="container mx-auto relative z-10 max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center glass-card relative overflow-hidden p-8 sm:p-12 md:p-14"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 20 }}
              className="mx-auto flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 mb-6 bg-primary/10 rounded-full text-primary"
            >
              <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" strokeWidth={2} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 bg-secondary/10 border border-secondary/20 text-secondary rounded-full"
            >
              <Sparkles className="w-4 h-4" />
              <span className="font-semibold uppercase tracking-wider text-xs">Success</span>
            </motion.div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Thank <span className="text-gradient-indigo">You!</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground mb-10 leading-relaxed max-w-sm mx-auto">
              Your message has been received. We'll get back to you within 24 hours to discuss your project.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl glow-hover shadow-glow-indigo transition-all"
              >
                <Home className="w-5 h-5" />
                <span>Back to Home</span>
              </Link>
              <a
                href="tel:+918287391530"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-card hover:bg-muted text-foreground border border-border font-semibold rounded-xl transition-all shadow-soft"
              >
                <Phone className="w-5 h-5" />
                <span>Call Us</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Minimal footer bar */}
      <div className="shrink-0 py-6 px-4 border-t border-border bg-background relative z-10">
        <p className="text-center text-sm font-medium text-muted-foreground tracking-wide">
          © {new Date().getFullYear()} Codequil. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default ThankYou;
