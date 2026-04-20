// src/string/slugify.ts
var slugify = (str) => {
  return str.toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, "-");
};

// src/string/truncate.ts
var truncate = (text, length = 100) => {
  if (!text) return "";
  return text.length > length ? text.slice(0, length).trim() + "..." : text;
};

// src/format/formatPrice.ts
var formatPrice = (price, locale = "fr-FR", currency = "EUR") => {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency
  }).format(price);
};

// src/async/delay.ts
var delay = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

// src/validation/isEmail.ts
var isEmail = (email) => {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};
export {
  delay,
  formatPrice,
  isEmail,
  slugify,
  truncate
};
