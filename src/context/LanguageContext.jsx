import { createContext, useContext, useState } from 'react';
import { translations } from '../locales/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  // Inicializamos el idioma predeterminado en español (es) por la solicitud del usuario
  const [language, setLanguage] = useState(localStorage.getItem('nekorank_lang') || 'es');

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem('nekorank_lang', lang);
  };

  const t = (section, key) => {
    return translations[language][section]?.[key] || translations['en'][section]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
