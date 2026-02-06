import React, { useState, useEffect, useRef } from 'react';
import { BookOpen, Search, Database, Cpu, TrendingUp, FileX, Play, Captions, UserCheck } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const data = [
  { month: 'M1', efficiency: 40, effort: 40 },
  { month: 'M2', efficiency: 48, effort: 42 },
  { month: 'M3', efficiency: 65, effort: 43 },
  { month: 'M4', efficiency: 90, effort: 45 },
  { month: 'M5', efficiency: 120, effort: 43 },
  { month: 'M6', efficiency: 160, effort: 40 },
];

export const Authority: React.FC = () => {
  const [isChartVisible, setIsChartVisible] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [areFeaturesVisible, setAreFeaturesVisible] = useState(false);
  const featuresRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const chartObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsChartVisible(true);
          chartObserver.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (chartRef.current) {
      chartObserver.observe(chartRef.current);
    }

    const featuresObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAreFeaturesVisible(true);
          featuresObserver.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (featuresRef.current) {
      featuresObserver.observe(featuresRef.current);
    }

    return () => {
      chartObserver.disconnect();
      featuresObserver.disconnect();
    };
  }, []);

  const handlePlayVideo = () => {
    setIsVideoPlaying(true);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play().catch(e => console.error("Autoplay prevented", e));
      }
    }, 100);
  };

  const getFeatureCardClass = (delayClass: string) => 
    `lg:col-span-3 bg-[#0A0A0A] p-6 rounded-2xl border border-white/5 hover:border-brand-accent/20 group hover:-translate-y-1 transition-all duration-700 ease-out flex flex-col ${
      areFeaturesVisible 
        ? 'opacity-100 translate-y-0' 
        : 'opacity-0 translate-y-12'
    } ${delayClass}`;

  return (
    <section 
      className="py-32 px-4 bg-brand-black relative overflow-hidden border-t border-white/5" 
      id="metodologia"
      aria-labelledby="methodology-title"
    >
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 relative z-10">
           <div className="inline-flex items-center gap-2 text-brand-accent border border-brand-accent/20 bg-brand-accent/5 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold mb-6">
              <FileX size={12} aria-hidden="true" /> Anti-Burocracia
           </div>
           
           <div className="flex flex-col md:flex-row justify-between items-end gap-12">
             <h2 id="methodology-title" className="font-display text-4xl md:text-6xl font-bold text-white max-w-2xl leading-[0.95] tracking-tight">
               Metodologia TAG08: <br/>
               <span className="text-gray-400">Transformando Caos em Estratégia.</span>
             </h2>
             <div className="max-w-md border-l border-white/10 pl-8 hidden md:block">
                <p className="text-gray-400 text-sm leading-relaxed">
                  Não entregamos papel. Entregamos processos rodando, equipe treinada e tecnologia instalada. Veja como funciona na prática.
                </p>
             </div>
           </div>
        </header>

        <div className="grid lg:grid-cols-12 gap-6">
          <article className="lg:col-span-7 bg-[#0A0A0A] rounded-2xl border border-white/5 overflow-hidden relative group min-h-[400px] flex flex-col shadow-2xl transition-colors hover:border-brand-accent/30" aria-label="Vídeo Manifesto da TAG08">
            {!isVideoPlaying ? (
              <div 
                className="absolute inset-0 z-20 cursor-pointer group flex flex-col justify-end p-8 md:p-10" 
                onClick={handlePlayVideo}
                role="button"
                aria-label="Reproduzir Manifesto em Vídeo"
              >
                <div className="absolute inset-0 bg-gray-900 z-0">
                    <img 
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
                      alt="Sócio da TAG08 explicando a metodologia" 
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700 mix-blend-luminosity grayscale"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90"></div>
                </div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
                  <div className="w-20 h-20 bg-white/10 border border-white/20 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:bg-brand-accent group-hover:border-brand-accent transition-all duration-300 backdrop-blur-md">
                    <Play size={32} className="text-white fill-white ml-1 group-hover:text-brand-black group-hover:fill-brand-black transition-colors" />
                  </div>
                </div>

                <header className="relative z-30 flex justify-between items-end">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 bg-brand-accent text-brand-black text-[10px] font-bold uppercase tracking-wider rounded-sm flex items-center gap-1">
                        Manifesto
                      </span>
                      <span className="px-2 py-0.5 border border-white/20 text-white/80 text-[10px] font-bold uppercase tracking-wider rounded-sm flex items-center gap-1 backdrop-blur-sm">
                        <Captions size={10} /> Legendas PT-BR
                      </span>
                    </div>
                    
                    <div>
                      <h3 className="text-3xl font-bold text-white font-display leading-none mb-1">
                        O Manifesto da Eficiência
                      </h3>
                      <div className="flex items-center gap-2 text-gray-400 text-xs">
                        <UserCheck size={12} className="text-brand-accent" />
                        <span>Com <strong className="text-gray-300">João Silva</strong>, Sócio-Diretor de Operações</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="hidden md:block text-right">
                    <p className="text-white font-mono text-xl font-bold">02:34</p>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest">Duração</span>
                  </div>
                </header>
              </div>
            ) : (
              <div className="w-full h-full bg-black relative animate-fade-in z-20">
                 <video 
                   ref={videoRef}
                   className="w-full h-full object-cover"
                   controls
                   autoPlay
                   playsInline
                   poster="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                 >
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-businessmen-having-a-meeting-in-an-office-22899-large.mp4" type="video/mp4" />
                    Seu navegador não suporta a tag de vídeo.
                 </video>
              </div>
            )}
          </article>

          <article className="lg:col-span-5 bg-[#0A0A0A] rounded-2xl border border-white/5 flex flex-col relative overflow-hidden shadow-xl min-h-[400px]">
             <header className="p-8 pb-0 z-10">
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 bg-brand-accent/10 rounded-lg inline-block">
                    <TrendingUp className="text-brand-accent w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Live Data</span>
                </div>
                <h3 className="text-xl font-bold text-white font-display mb-2">Eficiência vs. Esforço</h3>
                <p className="text-gray-400 text-xs leading-relaxed max-w-xs">
                  À medida que os processos amadurecem, o esforço manual cai e a eficiência dispara.
                </p>
             </header>

             {/* FIX: Use aspect prop to ensure valid dimensions before layout is fully ready */}
             <div className="w-full relative mt-4 overflow-hidden min-h-[300px]" ref={chartRef}>
                {isChartVisible && (
                  <div className="w-full h-full animate-fade-in">
                    <ResponsiveContainer width="100%" aspect={1.5}>
                      <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorEfficiency" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#DDF81D" stopOpacity={0.15}/>
                            <stop offset="95%" stopColor="#DDF81D" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                        <XAxis dataKey="month" tick={{ fill: '#444', fontSize: 10 }} axisLine={false} tickLine={false} dy={10} />
                        <YAxis tick={{ fill: '#444', fontSize: 10 }} axisLine={false} tickLine={false} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#000', border: '1px solid #333', color: '#fff', fontSize: '12px' }}
                          itemStyle={{ color: '#DDF81D' }}
                        />
                        <Area type="monotone" dataKey="efficiency" stroke="#DDF81D" strokeWidth={3} fillOpacity={1} fill="url(#colorEfficiency)" animationDuration={1500} />
                        <Area type="monotone" dataKey="effort" stroke="#444" strokeDasharray="4 4" strokeWidth={2} fill="transparent" animationDuration={1500} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none"></div>
             </div>
          </article>

          <article ref={featuresRef} className={getFeatureCardClass('delay-0')}>
            <header>
              <Search className="w-8 h-8 text-gray-500 group-hover:text-brand-accent mb-4 transition-colors" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-lg font-bold text-white mb-2 font-display">Diagnóstico "Raio-X"</h3>
            </header>
            <p className="text-gray-400 text-xs leading-relaxed">
              Mapeamento profundo do estado atual (As-Is) para o estado ideal (To-Be).
            </p>
          </article>

          <article className={getFeatureCardClass('delay-100')}>
            <header>
              <BookOpen className="w-8 h-8 text-gray-500 group-hover:text-brand-accent mb-4 transition-colors" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-lg font-bold text-white mb-2 font-display">Playbooks</h3>
            </header>
            <p className="text-gray-400 text-xs leading-relaxed">
              Manuais vivos que padronizam a execução e garantem qualidade previsível.
            </p>
          </article>

          <article className={getFeatureCardClass('delay-200')}>
            <header>
              <Database className="w-8 h-8 text-gray-500 group-hover:text-brand-accent mb-4 transition-colors" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-lg font-bold text-white mb-2 font-display">Knowledge Base</h3>
            </header>
            <p className="text-gray-400 text-xs leading-relaxed">
              Centralização do conhecimento da empresa. Fim da dependência de pessoas específicas.
            </p>
          </article>

          <article className={getFeatureCardClass('delay-300')}>
            <header>
              <Cpu className="w-8 h-8 text-gray-500 group-hover:text-brand-accent mb-4 transition-colors" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-lg font-bold text-white mb-2 font-display">Tech Stack</h3>
            </header>
            <p className="text-gray-400 text-xs leading-relaxed">
              Implementação de ERPs e CRMs como alavancas de eficiência, não custo.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};