"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Language, siteContent, type SiteContent } from "@/lib/siteContent";

type LanguageContextValue = {
  language: Language;
  content: SiteContent;
  /** First-time choice from the loader splash. Applies instantly + records preference. */
  chooseLanguage: (language: Language) => void;
  /**
   * Mid-session language switch (from the navbar). Triggers a brief
   * "translating site" loader, then commits the change.
   */
  requestLanguage: (language: Language) => void;
  hasChosenLanguage: boolean;
  initialized: boolean;
  switching: boolean;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "crofton-language";
const SWITCH_DURATION = 1100; // ms — loader visible duration during mid-session switch

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [hasChosenLanguage, setHasChosenLanguage] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [switching, setSwitching] = useState(false);
  const switchTimerRef = useRef<number | null>(null);

  // Hydrate previously chosen language from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Language | null;
      if (saved === "en" || saved === "es") {
        setLanguage(saved);
        setHasChosenLanguage(true);
        document.documentElement.lang = saved;
      }
    } catch {
      /* ignore storage errors */
    }
    setInitialized(true);
  }, []);

  // Cleanup any pending timers on unmount
  useEffect(() => {
    return () => {
      if (switchTimerRef.current !== null) {
        window.clearTimeout(switchTimerRef.current);
      }
    };
  }, []);

  const chooseLanguage = useCallback((selected: Language) => {
    setLanguage(selected);
    setHasChosenLanguage(true);
    try {
      window.localStorage.setItem(STORAGE_KEY, selected);
    } catch {
      /* ignore */
    }
    document.documentElement.lang = selected;
  }, []);

  const requestLanguage = useCallback(
    (selected: Language) => {
      if (selected === language) return;
      // Show loader, then swap content + persist + hide loader.
      setSwitching(true);
      // Halfway through the loader, swap the actual content so the user
      // sees the new language rendered behind the fade-out.
      if (switchTimerRef.current !== null) {
        window.clearTimeout(switchTimerRef.current);
      }
      window.setTimeout(() => {
        setLanguage(selected);
        try {
          window.localStorage.setItem(STORAGE_KEY, selected);
        } catch {
          /* ignore */
        }
        document.documentElement.lang = selected;
      }, SWITCH_DURATION * 0.55);

      switchTimerRef.current = window.setTimeout(() => {
        setSwitching(false);
        switchTimerRef.current = null;
      }, SWITCH_DURATION);
    },
    [language]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      content: siteContent[language],
      chooseLanguage,
      requestLanguage,
      hasChosenLanguage,
      initialized,
      switching,
    }),
    [language, hasChosenLanguage, initialized, switching, chooseLanguage, requestLanguage]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}

export function useSiteContent() {
  return useLanguage().content;
}
