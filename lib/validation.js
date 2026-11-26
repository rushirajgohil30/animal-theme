// Shared by the browser form and the API route so both apply identical rules.
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MOBILE_RE = /^\+?[0-9][0-9\s-]{6,17}[0-9]$/;

export function validateInquiry(input) {
  const data = {
    name: String(input?.name ?? "").trim(),
    email: String(input?.email ?? "").trim(),
    mobile: String(input?.mobile ?? "").trim(),
    city: String(input?.city ?? "").trim(),
    message: String(input?.message ?? "").trim(),
  };
  const errors = {};

  if (!data.name) errors.name = "Full name is required.";
  else if (data.name.length < 2) errors.name = "Name must be at least 2 characters.";
  else if (data.name.length > 100) errors.name = "Name is too long.";

  if (!data.email) errors.email = "Email address is required.";
  else if (!EMAIL_RE.test(data.email) || data.email.length > 254)
    errors.email = "Enter a valid email address.";

  const digits = data.mobile.replace(/\D/g, "");
  if (!data.mobile) errors.mobile = "Mobile number is required.";
  else if (!MOBILE_RE.test(data.mobile) || digits.length < 8 || digits.length > 15)
    errors.mobile = "Enter a valid mobile number (8-15 digits).";

  if (!data.city) errors.city = "City is required.";
  else if (data.city.length > 100) errors.city = "City name is too long.";

  if (!data.message) errors.message = "Message is required.";
  else if (data.message.length < 10) errors.message = "Message must be at least 10 characters.";
  else if (data.message.length > 2000) errors.message = "Message must be under 2000 characters.";

  return { data, errors, valid: Object.keys(errors).length === 0 };
}
