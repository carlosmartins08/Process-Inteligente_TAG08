import React, { useEffect, useState } from 'react';
import { Button } from './Button';
import { ArrowRight, Zap, X, AlertTriangle } from 'lucide-react';

export const FloatingCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const show = window.scrollY > 800;
      setIsVisible(show);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  const scrollToOffer = () => {
    document.getElementById('sebrae-offer')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-[90] flex flex-col items-end animate-fade-in gap-2">
      <div className={`
        bg-[#0F0F0F] border border-brand-accent/30 shadow-[0_0_40px_rgba(0,0,0,0.8)] 
        backdrop-blur-xl rounded-xl overflow-hidden transition-all duration-500 ease-out
        ${isExpanded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none h-0'}
      `}>
        <div className="bg-brand-accent/10 p-3 flex justify-between items-center border-b border-brand-accent/20">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">SEBRAETEC ATIVO</span>
          </div>
          <button onClick={() => setIsExpanded(false)} className="text-gray-500 hover:text-white transition-colors">
            <X size={14} />
          </button>
        </div>

        <div className="p-4 md:p-5 max-w-[320px]">
          <div className="flex items-start gap-3 mb-3">
            <AlertTriangle size={16} className="text-brand-accent shrink-0 mt-0.5" />
            <h4 className="text-white font-bold text-sm leading-tight">
              Este projeto não é para todas as empresas.
            </h4>
          </div>
          <p className="text-xs text-gray-400 mb-4 leading-relaxed border-l border-white/10 pl-3">
            Apenas CNPJs elegíveis acessam o subsídio de 70% para estruturar processos críticos.
          </p>
          <div className="bg-black/40 rounded-lg p-3 mb-4 border border-white/5 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-500">Valor Integral</span>
              <span className="text-gray-400 line-through">R$ 12.800,00</span>
            </div>
            <div className="h-px bg-white/10 w-full"></div>
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-brand-accent uppercase font-bold">Investimento Final</span>
              <span className="text-lg font-bold text-white">R$ 3.840,00</span>
            </div>
          </div>
          <Button
            onClick={scrollToOffer}
            className="w-full py-3 text-xs"
          >
            Verificar Elegibilidade <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>

      {!isExpanded && (
        <button
          onClick={() => setIsExpanded(true)}
          className="bg-brand-accent text-brand-black p-4 rounded-full shadow-lg hover:scale-110 transition-transform animate-bounce border-2 border-brand-black"
        >
          <Zap size={24} fill="currentColor" />
        </button>
      )}
    </div>
  );
};