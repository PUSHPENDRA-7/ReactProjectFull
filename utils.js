export function isValidShortcode(s) {
  if (!s) return false;
  if (typeof s !== "string") return false;
  return /^[a-zA-Z0-9_-]{4,12}$/.test(s);
}

export function computeExpiryDate(createdAt, validityMinutes) {
  return new Date(createdAt + validityMinutes * 60 * 1000);
}

export function isValidUrl(value) {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

export function generateRandomShortcode(len = 6) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < len; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}