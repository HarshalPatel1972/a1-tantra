export const NAME_REGEX = /^[a-zA-Z\s\-']{2,60}$/;
export const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeIndianPhone(value: string): string {
  let digitsOnly = value.replace(/\D/g, "");
  if (digitsOnly.length > 10) {
    if (digitsOnly.startsWith("91")) {
      digitsOnly = digitsOnly.substring(2);
    } else if (digitsOnly.startsWith("0")) {
      digitsOnly = digitsOnly.substring(1);
    }
  }
  return digitsOnly.slice(0, 10);
}

export function isValidHumanName(name: string): boolean {
  return NAME_REGEX.test(name.trim());
}

export function isValidIndianPhone(phone: string): boolean {
  return phone.length === 10 && INDIAN_PHONE_REGEX.test(phone);
}

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}
