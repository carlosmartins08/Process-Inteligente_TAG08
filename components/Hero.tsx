import React, { useEffect, useState, useRef } from 'react';
import { Button } from './Button';
import { BrandLogo } from './BrandLogo';
import { ArrowRight, ChevronDown, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

export const Hero: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuScrollY, setMenuScrollY] = useState(0);

  const divRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const offset = 150;
      const scrollPosition = window.scrollY + offset;

      const sections = [
        { id: 'home' },
        { id: 'problema' },
        { id: 'calculadora' },
        { id: 'metodologia' },
        { id: 'sebrae-offer' },
        { id: 'depoimentos' }
      ];

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      if (menuRef.current) {
        menuRef.current.scrollTop = 0;
      }
      setMenuScrollY(0);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const handleMenuScroll = () => {
    if (!menuRef.current) return;
    setMenuScrollY(menuRef.current.scrollTop);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const div = divRef.current;
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleFocus = () => setOpacity(1);
  const handleBlur = () => setOpacity(0);

  const scrollToSection = (id: string, e?: React.MouseEvent) => {
    e?.preventDefault();
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const menuItems = [
    { id: 'problema', label: 'O Problema' },
    { id: 'calculadora', label: 'Calculadora' },
    { id: 'metodologia', label: 'Metodologia' },
    { id: 'sebrae-offer', label: 'Subsídio' },
    { id: 'depoimentos', label: 'Depoimentos' },
  ];

  const sectionProgress: Record<string, number> = {
    home: 5,
    problema: 25,
    calculadora: 45,
    metodologia: 70,
    'sebrae-offer': 90,
    depoimentos: 100,
  };

  return (
    <header
      id="home"
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleFocus}
      onMouseLeave={handleBlur}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden bg-brand-black"
      aria-labelledby="titulo-hero"
    >
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[size:50px_50px] bg-grid-pattern opacity-[0.05]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-transparent to-brand-black"></div>
      </div>

      {/* Interactive Spotlight Effect */}
      <div
        className="absolute inset-0 z-0 transition-opacity duration-500 pointer-events-none"
        style={{
          opacity: opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(221, 248, 29, 0.08), transparent 40%)`
        }}
      >
        <div
          className="absolute inset-0 bg-[size:50px_50px]"
          style={{
            backgroundImage: 'linear-gradient(to right, #DDF81D 1px, transparent 1px), linear-gradient(to bottom, #DDF81D 1px, transparent 1px)',
            opacity: 0.25,
            maskImage: `radial-gradient(400px circle at ${position.x}px ${position.y}px, black, transparent)`,
            WebkitMaskImage: `radial-gradient(400px circle at ${position.x}px ${position.y}px, black, transparent)`
          }}
        ></div>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Navegação principal"
        className={`fixed left-1/2 -translate-x-1/2 z-50 w-full transition-all duration-500 ${scrolled ? 'top-6' : 'top-0'}`}
      >
        <div
          className={`mx-auto flex w-full max-w-6xl items-center justify-between px-6 transition-all duration-500 ${scrolled
              ? 'rounded-2xl bg-brand-black/80 py-3 border border-white/10 shadow-[0_25px_70px_rgba(0,0,0,0.65)] backdrop-blur-xl'
              : 'py-6 px-6 bg-transparent'
            }`}
        >
          <div className="flex items-center gap-4">
            <a href="https://tag08.com.br/" rel="home" title="TAG08" className="group flex items-center gap-4">
              <BrandLogo className="text-2xl md:text-3xl text-white transition-transform duration-300" color="white" />
              <div className="hidden md:flex flex-col leading-none">
                <span className="font-black tracking-tighter text-white group-hover:text-brand-accent">TAG08</span>
                <span className="text-[8px] uppercase tracking-[0.25em] text-white/60">Process Intelligence</span>
              </div>
            </a>
          </div>

          <div className="hidden md:flex items-center gap-4 bg-white/5 px-4 py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(item.id, e)}
                className={`relative px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${activeSection === item.id
                    ? 'bg-brand-lime text-brand-black shadow-[0_15px_40px_rgba(212,242,49,0.25)]'
                    : 'text-white/60 hover:text-white'
                  }`}
                aria-current={activeSection === item.id ? 'page' : undefined}
              >
                {item.label}
                {activeSection !== item.id && (
                  <span className="absolute inset-x-3 -bottom-1 h-[1px] bg-brand-lime origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
                )}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <a
              href="#contato"
              onClick={(e) => scrollToSection('sebrae-offer', e)}
              className={`hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] transition-all duration-300 ${scrolled
                  ? 'bg-brand-accent text-brand-black hover:bg-white'
                  : 'text-white border border-white/20 hover:border-brand-accent hover:text-brand-accent hover:bg-white/5'
                }`}
            >
              Agendar Diagnóstico
            </a>
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 text-brand-lime transition-transform duration-300 hover:scale-105"
              aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <div className="space-y-1.5 w-5">
                <span className={`block h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`block h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0 scale-x-0' : ''}`}></span>
                <span className={`block h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>
        {scrolled && (
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-[95vw] max-w-6xl rounded-b-2xl overflow-hidden">
            <div
              className="h-full bg-brand-lime shadow-[0_0_12px_rgba(221,248,29,0.8)] transition-all duration-500"
              style={{ width: `${sectionProgress[activeSection] ?? 5}%` }}
            ></div>
          </div>
        )}
      </nav>

      <div
        id="mobile-menu"
        ref={menuRef}
        onScroll={handleMenuScroll}
        aria-hidden={!isMenuOpen}
        role="dialog"
        className={`fixed inset-0 z-40 flex flex-col px-10 pt-24 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] bg-brand-black ${isMenuOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
          }`}
      >
        <div className="pointer-events-none select-none absolute inset-0 overflow-hidden">
          <div
            className="absolute top-0 -left-20 text-[22rem] md:text-[30rem] font-black text-white/5 leading-none mix-blend-soft-light"
            style={{
              transform: `translate(${isMenuOpen ? 0 : -100}px, ${menuScrollY * 0.15}px) rotate(${isMenuOpen ? -5 : -10}deg) scale(${isMenuOpen ? 1 + menuScrollY * 0.0001 : 1.1})`,
              opacity: isMenuOpen ? Math.max(0, 0.08 - menuScrollY * 0.0002) : 0,
              filter: `blur(${6 + menuScrollY * 0.01}px)`,
            }}
          >
            STUDIO
          </div>
          <div
            className="absolute bottom-40 -right-40 text-[18rem] md:text-[28rem] font-black text-brand-lime/10 leading-none mix-blend-overlay"
            style={{
              transform: `translate(${isMenuOpen ? 0 : 100}px, ${-menuScrollY * 0.35}px) rotate(${isMenuOpen ? 15 : 20}deg) scale(${isMenuOpen ? 0.95 + menuScrollY * 0.0003 : 0.8})`,
              opacity: isMenuOpen ? Math.min(0.06, 0.02 + menuScrollY * 0.0001) : 0,
              filter: `blur(${Math.max(0, 10 - menuScrollY * 0.01)}px)`,
            }}
          >
            TAG08
          </div>
          <div className="absolute inset-0 bg-noise opacity-10"></div>
        </div>

        <nav className="relative z-10 flex flex-col gap-6 pb-20" aria-label="Links do menu móvel">
          {menuItems.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                scrollToSection(item.id, e);
                setIsMenuOpen(false);
              }}
              className={`relative text-5xl md:text-6xl font-black text-white uppercase tracking-[0.2em] italic transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group`}
              style={{ transitionDelay: `${200 + idx * 75}ms` }}
            >
              <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-4">{item.label}</span>
              <span className="absolute bottom-1 left-0 h-1.5 bg-brand-lime transition-all duration-500 group-hover:w-full w-0"></span>
              <span className="text-[10px] font-black italic text-white/20 tracking-[0.4em] absolute -left-10 top-2">
                0{idx + 1}
              </span>
            </a>
          ))}

          <div className="mt-12 flex flex-col gap-8">
            <a
              href="#contato"
              onClick={(e) => {
                scrollToSection('sebrae-offer', e);
                setIsMenuOpen(false);
              }}
              className="inline-flex items-center justify-center gap-3 rounded-[3rem] bg-brand-lime px-16 py-6 text-2xl font-black uppercase tracking-[0.3em] text-brand-black transition-all duration-500 hover:bg-white hover:shadow-[0_20px_60px_rgba(212,255,0,0.2)] hover:scale-105 active:scale-95"
            >
              Solicitar Diagnóstico
              <ArrowRight size={24} />
            </a>

            <div className="flex items-center gap-6 text-[10px] font-black tracking-[0.4em] text-white/30">
              {['IG', 'LI', 'YT'].map((social) => (
                <span key={social} className="cursor-pointer transition-colors duration-300 hover:text-brand-lime">
                  {social}
                </span>
              ))}
            </div>
          </div>
        </nav>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center flex flex-col items-center">
        <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="inline-flex items-center px-4 py-1.5 border border-brand-accent/20 bg-brand-accent/5 rounded-full backdrop-blur-sm shadow-[0_0_15px_rgba(221,248,29,0.1)]">
            <div className="w-1.5 h-1.5 bg-brand-accent rounded-full mr-3 animate-pulse"></div>
            <span className="text-brand-accent text-[10px] font-bold tracking-[0.3em] uppercase font-display text-glow">
              Process Intelligence Unit
            </span>
          </div>
        </div>

        {/* Refined H1 Visual Hierarchy */}
        <h1 id="titulo-hero" className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[110px] font-extrabold leading-[0.85] tracking-tighter text-white mb-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <span className="block mb-2 md:mb-4">Substitua o Caos</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-[#f1ff85] to-brand-accent opacity-100 inline-block pb-2">
            por Estratégia.
          </span>
        </h1>

        <div className="mb-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <p className="text-lg md:text-xl text-gray-400 font-light max-w-3xl mx-auto leading-relaxed font-sans px-4">
            Substituímos a falta de direção por <strong className="text-white">clareza absoluta</strong>. <br className="hidden md:block" />
            Estruturamos sua operação para que ela funcione com <strong className="text-brand-accent">ordem, previsibilidade e lucro.</strong>
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-[10px] md:text-xs text-gray-500 font-mono uppercase tracking-widest mb-12 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center gap-2 px-3 py-1 border border-white/10 rounded-sm bg-white/5 hover:border-brand-accent/50 transition-colors">
            <CheckCircle2 size={12} className="text-brand-accent" /> Subsídio SEBRAE de 70%
          </div>
          <div className="flex items-center gap-2 px-3 py-1 border border-white/10 rounded-sm bg-white/5 hover:border-brand-accent/50 transition-colors">
            <ShieldAlert size={12} className="text-brand-accent" /> Foco em MPEs
          </div>
          <div className="flex items-center gap-2 px-3 py-1 border border-white/10 rounded-sm bg-white/5 hover:border-brand-accent/50 transition-colors">
            <CheckCircle2 size={12} className="text-brand-accent" /> Playbooks de Gestão
          </div>
        </div>

        <div className="flex flex-col items-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <Button onClick={() => scrollToSection('sebrae-offer')} className="group min-w-[280px] md:min-w-[340px] py-6 text-sm shadow-[0_0_40px_rgba(212,242,49,0.15)] hover:shadow-[0_0_60px_rgba(212,242,49,0.3)]">
            <span className="relative z-10 flex items-center justify-center gap-3">
              CONSULTAR ELEGIBILIDADE SEBRAETEC
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Button>
          <span className="text-[10px] text-gray-600 mt-4 uppercase tracking-widest font-mono">
            Projeto integral: R$ 12.800,00 | Com subsídio: R$ 3.840,00
          </span>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-gray-700 opacity-50">
        <ChevronDown size={24} strokeWidth={1} />
      </div>
    </header>
  );
};
