import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { validateName, validatePhone } from "@/lib/validation";
import { submitLeadToGoogleSheet } from "@/lib/googleSheets";

const LeadPopup = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [touched, setTouched] = useState<{ name?: boolean; phone?: boolean }>({});

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  const validate = () => {
    const nameErr = validateName(name);
    const phoneErr = validatePhone(phone);
    setErrors({ name: nameErr || undefined, phone: phoneErr || undefined });
    return !nameErr && !phoneErr;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await submitLeadToGoogleSheet({
        name,
        phone,
        source: "popup",
      });
    } catch (error) {
      console.error("Failed to submit popup lead to Google Sheet", error);
    }
    setOpen(false);
    setName("");
    setPhone("");
    setErrors({});
    setTouched({});
    navigate("/thank-you");
  };

  const handleBlur = (field: "name" | "phone") => {
    setTouched((t) => ({ ...t, [field]: true }));
    if (field === "name") setErrors((e) => ({ ...e, name: validateName(name) || undefined }));
    else setErrors((e) => ({ ...e, phone: validatePhone(phone) || undefined }));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="border-4 border-foreground shadow-brutal bg-background p-6 sm:p-8 max-w-md rounded-none">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold font-mono uppercase">
            Get Free Consultation
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Share your details and we&apos;ll get back to you within 24 hours.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="popup-name" className="font-mono font-bold uppercase text-sm">
              Your Name
            </Label>
            <Input
              id="popup-name"
              type="text"
              placeholder="Enter your name (min 2 characters)"
              value={name}
              onChange={(e) => {
                const value = e.target.value;
                setName(value);
                if (touched.name) setErrors((prev) => ({ ...prev, name: validateName(value) || undefined }));
              }}
              onBlur={() => handleBlur("name")}
              className={`border-4 rounded-none h-11 ${errors.name ? "border-destructive focus:border-destructive" : "border-foreground focus:border-primary"}`}
              maxLength={50}
              autoComplete="name"
            />
            {errors.name && <p className="text-xs text-destructive font-medium">{errors.name}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="popup-phone" className="font-mono font-bold uppercase text-sm">
              Phone Number
            </Label>
            <Input
              id="popup-phone"
              type="tel"
              placeholder="10-digit number (e.g. 9876543210)"
              value={phone}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, "").slice(0, 10);
                setPhone(v);
                if (touched.phone) setErrors((prev) => ({ ...prev, phone: validatePhone(v) || undefined }));
              }}
              onBlur={() => handleBlur("phone")}
              className={`border-4 rounded-none h-11 ${errors.phone ? "border-destructive focus:border-destructive" : "border-foreground focus:border-primary"}`}
              maxLength={10}
              autoComplete="tel"
            />
            {errors.phone && <p className="text-xs text-destructive font-medium">{errors.phone}</p>}
          </div>
          <button
            type="submit"
            className="w-full py-3 px-6 bg-primary text-primary-foreground font-bold uppercase tracking-wider border-4 border-foreground shadow-brutal hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all text-sm"
          >
            Submit
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default LeadPopup;
