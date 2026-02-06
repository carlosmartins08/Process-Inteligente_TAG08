import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Language, LanguageContextType } from '../types';
import { translations } from '../locales/translations';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt');

  // Função recursiva segura para buscar chaves aninhadas (ex: 'hero.title')
  const t = (key: string): string => {
    const keys = key.split('.');
    let value: any = translations[language];

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        // Fallback para Português se a chave não existir no idioma selecionado
        let fallback: any = translations['pt'];
        for (const fk of keys) {
           if (fallback && typeof fallback === 'object' && fk in fallback) {
             fallback = fallback[fk];
           } else {
             return key; // Retorna a própria chave se não encontrar nada
           }
        }
        return fallback || key;
      }
    }

    return typeof value === 'string' ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};