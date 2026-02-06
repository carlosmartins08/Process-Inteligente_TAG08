import React from 'react';
import { UserMinus, FileQuestion, MessageSquareWarning, ArrowRight, AlertOctagon, TrendingDown, Lock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Problem: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="problema" className="py-32 px-4 bg-brand-dark border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-red-500 font-bold uppercase tracking-widest text-[10px] mb-4 border border-red-500/20 px-3 py-1 rounded-full bg-red-500/5">
              <AlertOctagon size={12} /> {t('problem.tag')}
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white leading-[0.95] tracking-tighter">
              {t('problem.title')} <br />
              <span className="text-gray-400">{t('problem.titleHighlight')}</span>
            </h2>
          </div>
          <p className="text-gray-400 font-light max-w-sm text-sm border-l border-white/10 pl-6 leading-relaxed">
             {t('problem.desc')}
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-6 md:grid-rows-2 gap-6">
          
          {/* Card 1: Large Feature */}
          <div className="md:col-span-4 bg-[#0A0A0A] p-8 md:p-10 rounded-2xl border border-white/5 hover:border-brand-accent/30 transition-all duration-500 group relative overflow-hidden hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-accent/5">
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 blur-[80px] rounded-full pointer-events-none group-hover:bg-brand-accent/10 transition-colors"></div>
             <div className="relative z-10">
               <div className="w-14 h-14 bg-brand-black border border-white/10 flex items-center justify-center rounded-xl mb-6 group-hover:scale-110 group-hover:border-brand-accent/50 transition-all duration-500 shadow-lg">
                  <UserMinus className="text-brand-accent" size={24} />
               </div>
               <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 font-display">{t('problem.cards.heroes.title')}</h3>
               <p className="text-gray-400 leading-relaxed max-w-lg text-sm md:text-base">
                 {t('problem.cards.heroes.desc')}
               </p>
             </div>
          </div>

          {/* Card 2: Stat Style */}
          <div className="md:col-span-2 bg-[#0A0A0A] p-8 rounded-2xl border border-white/5 hover:border-red-500/30 transition-all duration-500 group flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl hover:shadow-red-900/10">
             <div className="flex justify-between items-start">
                <div className="p-3 bg-brand-black border border-white/5 rounded-lg group-hover:border-red-500/30 transition-colors">
                  <FileQuestion className="text-gray-500 group-hover:text-red-500 transition-colors" size={20} />
                </div>
                <span className="text-[10px] font-bold tracking-widest text-red-500 uppercase bg-red-500/10 px-2 py-1 rounded-full">{t('problem.cards.invisible.tag')}</span>
             </div>
             <div>
               <h3 className="text-xl font-bold text-white mb-2 font-display">{t('problem.cards.invisible.title')}</h3>
               <p className="text-gray-500 text-xs leading-relaxed border-l-2 border-white/10 pl-3 group-hover:border-red-500 transition-colors">
                 {t('problem.cards.invisible.desc')}
               </p>
             </div>
          </div>

          {/* Card 3: Vertical */}
          <div className="md:col-span-2 bg-[#0A0A0A] p-8 rounded-2xl border border-white/5 hover:border-brand-accent/30 transition-all duration-500 group hover:-translate-y-1">
             <div className="mb-6 inline-block">
                <MessageSquareWarning className="text-gray-500 group-hover:text-white transition-colors" size={28} />
             </div>
             <h3 className="text-xl font-bold text-white mb-3 font-display">{t('problem.cards.comm.title')}</h3>
             <p className="text-gray-400 text-sm leading-relaxed">
               {t('problem.cards.comm.desc')}
             </p>
          </div>

          {/* Card 4: Action/Result */}
          <div className="md:col-span-2 bg-gradient-to-br from-[#0A0A0A] to-black p-8 rounded-2xl border border-white/5 hover:border-brand-accent/30 transition-all duration-500 group relative hover:-translate-y-1">
             <div className="mb-6 inline-block p-2 bg-white/5 rounded-lg">
                <TrendingDown className="text-gray-400 group-hover:text-red-500 transition-colors" size={20} />
             </div>
             <h3 className="text-xl font-bold text-white mb-3 font-display">{t('problem.cards.margin.title')}</h3>
             <p className="text-gray-400 text-sm leading-relaxed">
               {t('problem.cards.margin.desc')}
             </p>
          </div>

          {/* Card 5: Quote/Solution Tease */}
          <div className="md:col-span-2 bg-brand-accent p-8 rounded-2xl flex flex-col justify-center relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-multiply"></div>
             <div className="relative z-10">
               <div className="flex items-center gap-2 mb-4">
                  <Lock className="text-brand-black w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-black/70">Mentalidade</span>
               </div>
               <p className="text-brand-black font-bold text-xl md:text-2xl font-display leading-[0.95] mb-6 tracking-tight">
                 {t('problem.cards.quote')}
               </p>
               <div className="w-full h-px bg-brand-black/10"></div>
             </div>
             <ArrowRight className="absolute bottom-6 right-6 text-brand-black opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
          </div>

        </div>

      </div>
    </section>
  );
};