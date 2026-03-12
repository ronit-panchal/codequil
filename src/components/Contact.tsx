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
    value: "hello@growthscale.com",
    href: "mailto:hello@growthscale.com",
    color: "bg-primary",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 82873 91530",
    href: "tel:+918287391530",
    color: "bg-secondary",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Delhi, India",
    href: "#",
    color: "bg-accent",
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
    <section id="contact" className="py-10 sm:py-16 md:py-20 lg:py-24 bg-muted relative overflow-hidden">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="container mx-auto px-3 sm:px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-6 sm:mb-12 md:mb-16"
        >
          <span className="inline-block px-2.5 py-1 sm:px-4 sm:py-2 mb-2 sm:mb-4 bg-secondary text-secondary-foreground font-mono font-bold uppercase text-[10px] sm:text-sm border-2 sm:border-4 border-foreground">
            Get In Touch
          </span>
          <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2 sm:mb-4">
            Let's Start{" "}
            <span className="text-gradient-hot">Your Project</span>
          </h2>
          <p className="text-xs sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto px-1 sm:px-0">
            Have a project in mind? We'd love to hear about it. Fill out the form or reach out directly through any of these channels.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-5 sm:gap-8 md:gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="bg-card border-2 sm:border-4 border-foreground shadow-brutal p-3 sm:p-6 md:p-8">
              <div className="space-y-3 sm:space-y-6">
                <div>
                  <label className="block font-mono font-bold uppercase text-[10px] sm:text-sm mb-1 sm:mb-2">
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
                    className={`w-full px-2.5 py-2 sm:px-4 sm:py-3 bg-background border-2 sm:border-4 outline-none font-medium text-sm sm:text-base ${errors.name ? "border-destructive focus:border-destructive" : "border-foreground focus:border-primary"}`}
                    placeholder="John Doe (min 2 characters)"
                    maxLength={50}
                    autoComplete="name"
                  />
                  {errors.name && <p className="text-xs text-destructive font-medium mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block font-mono font-bold uppercase text-[10px] sm:text-sm mb-1 sm:mb-2">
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
                    className={`w-full px-2.5 py-2 sm:px-4 sm:py-3 bg-background border-2 sm:border-4 outline-none font-medium text-sm sm:text-base ${errors.phone ? "border-destructive focus:border-destructive" : "border-foreground focus:border-primary"}`}
                    placeholder="10-digit number (e.g. 9876543210)"
                    maxLength={10}
                    autoComplete="tel"
                  />
                  {errors.phone && <p className="text-xs text-destructive font-medium mt-1">{errors.phone}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 sm:px-8 sm:py-4 bg-primary text-primary-foreground font-bold uppercase tracking-wider text-xs sm:text-base border-2 sm:border-4 border-foreground hover-brutal"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                  Send Message
                </button>

                <p className="text-center text-xs sm:text-sm text-muted-foreground">
                  We'll get back to you within 24 hours.
                </p>
              </div>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-3 sm:space-y-4 md:space-y-6"
          >
            {contactInfo.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="flex items-center gap-3 sm:gap-4 p-3 sm:p-5 md:p-6 bg-card border-2 sm:border-4 border-foreground shadow-brutal hover-brutal group"
              >
                <div className={`${item.color} p-2.5 sm:p-4 border-2 sm:border-4 border-foreground shrink-0`}>
                  <item.icon className="w-4 h-4 sm:w-6 sm:h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-[10px] sm:text-sm text-muted-foreground uppercase">{item.label}</p>
                  <p className="text-sm sm:text-lg md:text-xl font-bold truncate">{item.value}</p>
                </div>
                <ArrowRight className="w-4 h-4 sm:w-6 sm:h-6 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </a>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/918920183166?text=Hi%2C%20I%20have%20a%20project%20in%20mind."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 sm:gap-3 p-3 sm:p-5 md:p-6 bg-secondary text-secondary-foreground border-2 sm:border-4 border-foreground shadow-brutal hover-brutal"
            >
              <MessageCircle className="w-4 h-4 sm:w-6 sm:h-6" />
              <span className="text-xs sm:text-lg md:text-xl font-bold uppercase">Chat on WhatsApp</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
