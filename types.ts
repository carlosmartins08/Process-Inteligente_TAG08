export interface NavItem {
  label: string;
  href: string;
}

export interface ServicePoint {
  title: string;
  description: string;
  icon: 'brain' | 'target' | 'chart' | 'zap';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export enum AiStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface AiInsight {
  tip: string;
  category: string;
}

// Novos tipos para Idiomas
export type Language = 'pt' | 'en' | 'es' | 'fr';

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}