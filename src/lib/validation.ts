// Validation helpers for forms

export const validateName = (name: string): string | null => {
  const trimmed = name.trim();
  if (trimmed.length < 2) return "Name must be at least 2 characters";
  if (trimmed.length > 50) return "Name must be less than 50 characters";
  if (!/^[a-zA-Z\s\-'.]+$/.test(trimmed)) return "Name can only contain letters and spaces";
  return null;
};

export const validatePhone = (phone: string): string | null => {
  const digits = phone.replace(/\D/g, "");
  if (digits.length !== 10) return "Enter a valid 10-digit mobile number";
  return null;
};
