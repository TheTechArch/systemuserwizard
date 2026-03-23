import { useState, useCallback } from "react";
import { type Language, translations } from "./translations";

export function useTranslation() {
  const [language, setLanguage] = useState<Language>(() => {
    const browserLang = navigator.language.toLowerCase();
    return browserLang.startsWith("nb") || browserLang.startsWith("nn") || browserLang.startsWith("no")
      ? "nb"
      : "en";
  });

  const t = useCallback(
    (key: keyof (typeof translations)["en"]) => translations[language][key],
    [language]
  );

  return { t, language, setLanguage };
}
