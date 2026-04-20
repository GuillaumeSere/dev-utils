"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  delay: () => delay,
  formatPrice: () => formatPrice,
  isEmail: () => isEmail,
  slugify: () => slugify,
  truncate: () => truncate
});
module.exports = __toCommonJS(index_exports);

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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  delay,
  formatPrice,
  isEmail,
  slugify,
  truncate
});
