import React, { useEffect, useState } from 'react';

export const ScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const calculateProgress = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;

      // Se a página não tiver scroll, progresso é 0
      const totalScroll = documentHeight - windowHeight;
      if (totalScroll <= 0) {
        setProgress(0);
        return;
      }

      const currentProgress = (scrollTop / totalScroll) * 100;
      setProgress(currentProgress);
    };

    window.addEventListener('scroll', calculateProgress);
    // Calcular inicial
    calculateProgress();

    return () => window.removeEventListener('scroll', calculateProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] z-[100] pointer-events-none">
      {/* Background track (opcional, mas ajuda no contraste se o fundo for claro em alguma seção) */}
      <div className="absolute top-0 left-0 w-full h-full bg-brand-black/20 backdrop-blur-sm"></div>
      
      {/* The Progress Bar */}
      <div 
        className="h-full bg-brand-accent shadow-[0_0_15px_rgba(221,248,29,0.8)] transition-all duration-100 ease-out relative"
        style={{ width: `${progress}%` }}
      >
        {/* The "Leading Edge" Glow/Spark - A ponta do laser */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-[100px] h-[4px] bg-gradient-to-r from-transparent to-white blur-[2px] opacity-70"></div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 bg-white rounded-full blur-[2px] shadow-[0_0_10px_white]"></div>
      </div>
    </div>
  );
};