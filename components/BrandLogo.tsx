import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon' | 'stamp';
  color?: 'white' | 'black' | 'lime';
}

export const BrandLogo: React.FC<LogoProps> = ({ className = '', variant = 'full', color = 'white' }) => {
  const colors = {
    white: '#FFFFFF',
    black: '#000000',
    lime: '#DDF81D'
  };

  const fillColor = colors[color];

  /**
   * Símbolo geométrico baseado na imagem fornecida:
   * 4 peças idênticas rotacionadas 90 graus que criam um espaço negativo central.
   */
  const SymbolPath = () => (
    <g transform="translate(5, 5) scale(0.875)">
      {/* Top piece (horizontal -> curves down) */}
      <path d="M 0 20 H 35 C 45 20 50 25 50 35 V 50" stroke="currentColor" strokeWidth="15" fill="none" strokeLinecap="butt" />
      {/* Right piece (vertical -> curves left) */}
      <path d="M 60 0 V 35 C 60 45 55 50 45 50 H 30" stroke="currentColor" strokeWidth="15" fill="none" strokeLinecap="butt" transform="rotate(90, 40, 40)" />
      {/* Bottom piece (horizontal -> curves up) */}
      <path d="M 80 60 H 45 C 35 60 30 55 30 45 V 30" stroke="currentColor" strokeWidth="15" fill="none" strokeLinecap="butt" transform="rotate(180, 40, 40)" />
      {/* Left piece (vertical -> curves right) */}
      <path d="M 20 80 V 45 C 20 35 25 30 35 30 H 50" stroke="currentColor" strokeWidth="15" fill="none" strokeLinecap="butt" transform="rotate(270, 40, 40)" />
    </g>
  );

  if (variant === 'icon') {
    return (
      <svg viewBox="0 0 80 80" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: fillColor }}>
        <SymbolPath />
      </svg>
    );
  }

  if (variant === 'stamp') {
    return (
      <div className={`relative flex items-center justify-center ${className}`} style={{ color: fillColor }}>
        <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_12s_linear_infinite] absolute inset-0 opacity-80">
          <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
          <text fontSize="10" fontWeight="800" fontFamily="Darker Grotesque" fill="currentColor" letterSpacing="3px">
            <textPath href="#circlePath" startOffset="0%">
              TAG08 • PROCESS INTELLIGENCE • TAG08 • STRATEGY •
            </textPath>
          </text>
        </svg>
        <svg viewBox="0 0 80 80" className="w-1/3 h-1/3" fill="none" xmlns="http://www.w3.org/2000/svg">
          <SymbolPath />
        </svg>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`} style={{ color: fillColor }}>
      <svg viewBox="0 0 80 80" className="h-[1.2em] w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <SymbolPath />
      </svg>
      <span className="font-display font-black tracking-tighter text-[1.1em] leading-none uppercase">
        TAG08
      </span>
    </div>
  );
};