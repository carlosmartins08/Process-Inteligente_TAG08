import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cookie, Settings2 } from 'lucide-react';
import { Button } from './Button';

export const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Verifica se já aceitou
    const consent = localStorage.getItem('tag08-cookie-consent');
    if (!consent) {
      // Pequeno delay para não impactar a animação de entrada do site
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('tag08-cookie-consent', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 inset-x-4 md:inset-x-auto md:left-6 md:right-auto z-[100] max-w-lg w-full animate-fade-in">
      {/* Container Principal com efeito Glass/HUD */}
      <div className="bg-[#0F0F0F]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-[0_0_50px_rgba(0,0,0,0.7)] relative overflow-hidden group">

        {/* Efeito de Brilho sutil na borda superior */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

        {/* Background Noise sutil */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-20 pointer-events-none"></div>

        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 relative z-10">

          {/* Ícone com Glow */}
          <div className="shrink-0 hidden md:block">
            <div className="w-10 h-10 bg-brand-accent/10 rounded-xl flex items-center justify-center border border-brand-accent/20 shadow-[0_0_15px_rgba(221,248,29,0.15)]">
              <ShieldCheck className="text-brand-accent" size={20} />
            </div>
          </div>

          {/* Texto */}
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <h4 className="text-white font-display font-bold text-lg tracking-tight">Privacidade</h4>
              <span className="bg-white/10 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded text-gray-400 border border-white/5">LGPD</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              Utilizamos cookies para análise de performance. Ao continuar, você concorda com nossa Política.
            </p>
          </div>

          {/* Botões de Ação */}
          <div className="flex items-center gap-3 w-full md:w-auto shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-white/5 mt-2 md:mt-0 justify-end">
            <button
              onClick={() => setIsVisible(false)}
              className="text-xs font-bold text-gray-500 hover:text-white transition-colors px-3 py-2 uppercase tracking-wider flex items-center gap-2 group/btn"
            >
              <Settings2 size={14} className="group-hover/btn:rotate-90 transition-transform" />
            </button>

            <Button
              onClick={handleAccept}
              className="px-5 py-2.5 rounded-lg flex-1 md:flex-none"
            >
              Concordar
            </Button>
          </div>

        </div>
      </div>
    </div>
  );
};