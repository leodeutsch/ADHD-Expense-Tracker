import * as Localization from "expo-localization";
import i18n, { type Resource } from "i18next";
import { initReactI18next } from "react-i18next";
import { translations } from "./resources/translation";

const SUPPORTED = ["pt", "en"] as const;

// Estrutura flat - todas as traduções em um só namespace
const resources = {
  pt: {
    translation: {
      // Flatten da estrutura aninhada
      ...flattenTranslations(translations.pt),
    },
  },
  en: {
    translation: {
      ...flattenTranslations(translations.en),
    },
  },
} as const;

// Função para achatar as traduções
function flattenTranslations(obj: any, prefix = ""): Record<string, string> {
  const flattened: Record<string, string> = {};

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const newKey = prefix ? `${prefix}.${key}` : key;

      if (typeof obj[key] === "object" && obj[key] !== null) {
        Object.assign(flattened, flattenTranslations(obj[key], newKey));
      } else {
        flattened[newKey] = obj[key];
      }
    }
  }

  return flattened;
}

function resolveInitialLanguage(): string {
  const locales = Localization.getLocales();
  const first = locales && locales.length > 0 ? locales[0] : undefined;

  if (first?.languageCode?.toLowerCase() === "pt") {
    return "pt";
  }

  return "en";
}

export async function setupI18n() {
  const initial = resolveInitialLanguage();

  await i18n.use(initReactI18next).init({
    resources: resources as unknown as Resource,
    lng: initial,
    fallbackLng: "en",
    supportedLngs: SUPPORTED as unknown as string[],
    nonExplicitSupportedLngs: true,
    defaultNS: "translation", // Mudança aqui
    interpolation: { escapeValue: false },
    returnNull: false,
    debug: false,
  });
}

export default i18n;
