import React, { createContext, useContext, useEffect, useState } from 'react';
import { LanguageCode } from '../types/bapon';
import { LOCALES, UILocaleCopy } from '../data/i18n';

interface AppContextValue {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  copy: UILocaleCopy;
  activePolicySlug: string | null;
  openPolicy: (slug: string) => void;
  closePolicy: () => void;
  consultationOpen: boolean;
  openConsultation: (presetTopic?: string) => void;
  closeConsultation: () => void;
  presetTopic: string;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [lang, setLang] = useState<LanguageCode>('en');
  const [activePolicySlug, setActivePolicySlug] = useState<string | null>(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [presetTopic, setPresetTopic] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const openConsultation = (topic = '') => {
    setPresetTopic(topic);
    setConsultationOpen(true);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        setLang,
        copy: LOCALES[lang],
        activePolicySlug,
        openPolicy: (slug) => setActivePolicySlug(slug),
        closePolicy: () => setActivePolicySlug(null),
        consultationOpen,
        openConsultation,
        closeConsultation: () => setConsultationOpen(false),
        presetTopic,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
