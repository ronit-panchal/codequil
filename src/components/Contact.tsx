import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { validateName, validatePhone } from "@/lib/validation";
import { Mail, Phone, MapPin, MessageCircle, Send, ArrowRight } from "lucide-react";
import { submitLeadToGoogleSheet } from "@/lib/googleSheets";

const contactInfo = [
  {
    icon: Mail,
    label: "Email Us",
    value: "codequil@outlook.com",
    href: "mailto:codequil@outlook.com",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 82873 91530",
    href: "tel:+918287391530",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Johri Enclave, Delhi - 110094, India",
    href: "#",
  },
];

const Contact = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", phone: "" });
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const validate = () => {
    const nameErr = validateName(formData.name);
    const phoneErr = validatePhone(formData.phone);
    setErrors({ name: nameErr || undefined, phone: phoneErr || undefined });
    return !nameErr && !phoneErr;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await submitLeadToGoogleSheet({
        name: formData.name,
        phone: formData.phone,
        source: "contact",
      });
      navigate("/thank-you");
    } catch (error) {
      console.error("Failed to submit lead to Google Sheet", error);
      navigate("/thank-you");
    }
  };

  const handleBlur = (field: "name" | "phone") => {
    if (field === "name") setErrors((prev) => ({ ...prev, name: validateName(formData.name) || undefined }));
    else setErrors((prev) => ({ ...prev, phone: validatePhone(formData.phone) || undefined }));
  };

  return (
    <section id="contact" className="py-20 lg:py-32 bg-card relative overflow-hidden">
      <div className="absolute inset-0 bg-dots-subtle opacity-50" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-primary bg-primary/10 border border-primary/20 rounded-full">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Let's start <br />
            <span className="text-gradient-indigo">your project.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind? We'd love to hear about it. Fill out the form or reach out directly through any of these channels.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8 md:p-10">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-foreground/80 uppercase tracking-widest">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      const value = e.target.value;
                      setFormData({ ...formData, name: value });
                      if (errors.name) setErrors((prev) => ({ ...prev, name: validateName(value) || undefined }));
                    }}
                    onBlur={() => handleBlur("name")}
                    className={`w-full bg-background/50 border ${errors.name ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"} px-4 py-3 rounded-lg outline-none transition-all shadow-sm focus:ring-1 focus:ring-primary`}
                    placeholder="John Doe"
                    maxLength={50}
                    autoComplete="name"
                  />
                  {errors.name && <p className="text-xs text-destructive font-medium mt-2">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-foreground/80 uppercase tracking-widest">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\D/g, "").slice(0, 10);
                      setFormData({ ...formData, phone: v });
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: validatePhone(v) || undefined }));
                    }}
                    onBlur={() => handleBlur("phone")}
                    className={`w-full bg-background/50 border ${errors.phone ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"} px-4 py-3 rounded-lg outline-none transition-all shadow-sm focus:ring-1 focus:ring-primary`}
                    placeholder="10-digit number (e.g. 9876543210)"
                    maxLength={10}
                    autoComplete="tel"
                  />
                  {errors.phone && <p className="text-xs text-destructive font-medium mt-2">{errors.phone}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground font-semibold py-4 rounded-xl glow-hover shadow-glow-indigo flex justify-center items-center gap-2 mt-4"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Message</span>
                </button>

                <p className="text-center text-sm text-muted-foreground pt-4">
                  We'll get back to you within 24 hours.
                </p>
              </div>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            {contactInfo.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="glass-card p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 group hover:-translate-y-1 transition-transform"
              >
                <div className="bg-primary/10 text-primary p-3 sm:p-4 rounded-full shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">{item.label}</p>
                  <p className="text-base sm:text-lg lg:text-xl font-bold text-foreground truncate">{item.value}</p>
                </div>
                <ArrowRight className="hidden sm:block w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:-translate-x-2 transition-all" />
              </a>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/918920183166"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card bg-secondary/10 border-secondary/20 hover:bg-secondary hover:text-secondary-foreground text-foreground p-5 sm:p-6 flex items-center justify-center gap-2 sm:gap-3 transition-all duration-300 group mt-4 sm:mt-auto"
            >
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="text-base sm:text-lg font-bold">Chat on WhatsApp</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
