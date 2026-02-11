import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

import global_en from "./translations/en/global.json";
import global_fr from "./translations/fr/global.json";
import global_es from "./translations/es/global.json";
import i18next from "i18next";
import { I18nextProvider } from "react-i18next";
localStorage.setItem("i18nextLng", "en");
const savedLanguage = localStorage.getItem("i18nextLng") || "en";

i18next.init({
  interpolation: { escapeValue: false },
  lng: savedLanguage,
  // fallbackLng: "en",
  resources: {
    en: {
      global: global_en,
    },
    fr: {
      global: global_fr,
    },
    es: {
      global: global_es,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <I18nextProvider i18n={i18next}>
      <App />
    </I18nextProvider>
  </StrictMode>,
);
