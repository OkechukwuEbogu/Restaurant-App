// index.js - Configures multi-language support for Okebo

import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Import our translation files
import en from "./locales/en.json";
import fr from "./locales/fr.json";
import es from "./locales/es.json";
import ar from "./locales/ar.json";

// Configure the translation system
i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    fr: { translation: fr },
    es: { translation: es },
    ar: { translation: ar },
  },

  // Default language
  lng: "en",

  // Fallback if a translation is missing
  fallbackLng: "en",

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
