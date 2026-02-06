import React from 'react';
import { Layers, Briefcase, Users, ShoppingCart, Target, Clock, RefreshCw, ArrowDown, ArrowRight, MousePointerClick } from 'lucide-react';

export const Process: React.FC = () => {
  return (
    <section className="py-32 px-4 bg-white text-brand-black overflow-hidden" id="metodologia" aria-label="Nossa Metodologia">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section - Isolated with whitespace */}
        <div className="text-center mb-32 max-w-3xl mx-auto relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-12 w-32 h-32 bg-brand-accent/20 blur-[60px] rounded-full pointer-events-none"></div>
          
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-[10px] font-bold tracking-[0.2em] uppercase bg-gray-100 border border-gray-200 rounded-full text-gray-600">
             <MousePointerClick size={12} /> Roadmap de Execução
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 tracking-tight text-brand-black">
            Um passo de cada vez.<br/>
            <span className="text-gray-500">Na velocidade da sua realidade.</span>
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed font-light max-w-2xl mx-auto">
            Sabemos que sua empresa não pode parar para ser "consertada". Por isso, nossa atuação é cirúrgica, modular e não trava sua operação diária.
          </p>
        </div>

        {/* Timeline Layout - Ordered List for Semantic Sequence */}
        <ol className="relative space-y-32 mb-40 list-none p-0 m-0">
           {/* Connecting Line (Absolute) - Visual Only */}
           <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gray-200 to-transparent -translate-x-1/2 hidden md:block" aria-hidden="true"></div>
           <div className="absolute left-[28px] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gray-200 to-transparent -translate-x-1/2 md:hidden" aria-hidden="true"></div>

           {/* Step 1 */}
           <li className="relative flex flex-col md:flex-row gap-8 md:gap-0 items-start md:items-center group">
             <div className="md:w-1/2 md:pr-24 text-left md:text-right order-2 md:order-1">
                <h3 className="text-3xl font-display font-bold mb-4 group-hover:text-brand-black/70 transition-colors">Foco Único (Deep Dive)</h3>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed font-light">
                  Não tentamos abraçar o mundo. Resolvemos <strong>um departamento por vez</strong>. Isso garante profundidade no diagnóstico e implementação real, sem gerar caos na equipe atual.
                </p>
             </div>
             
             <div className="relative z-10 order-1 md:order-2 shrink-0">
               <div className="w-14 h-14 bg-white text-brand-black rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-gray-200 group-hover:scale-110 group-hover:border-brand-accent transition-all duration-300">
                 <Target size={24} className="group-hover:text-brand-black transition-colors" />
               </div>
             </div>

             <div className="md:w-1/2 md:pl-24 order-3 hidden md:block" aria-hidden="true">
               <span className="text-[120px] font-display font-black text-gray-100 leading-none select-none group-hover:text-gray-200 transition-colors">01</span>
             </div>
           </li>

           {/* Step 2 */}
           <li className="relative flex flex-col md:flex-row gap-8 md:gap-0 items-start md:items-center group">
             <div className="md:w-1/2 md:pr-24 text-right order-2 md:order-1 hidden md:block" aria-hidden="true">
               <span className="text-[120px] font-display font-black text-gray-100 leading-none select-none group-hover:text-gray-200 transition-colors">02</span>
             </div>
             
             <div className="relative z-10 order-1 shrink-0">
               <div className="w-14 h-14 bg-brand-black text-brand-accent rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.2)] border-4 border-white group-hover:scale-110 transition-all duration-300">
                 <Clock size={24} />
               </div>
             </div>

             <div className="md:w-1/2 md:pl-24 order-2 md:order-3">
                <h3 className="text-3xl font-display font-bold mb-4 group-hover:text-brand-black/70 transition-colors">Ritmo Ajustado</h3>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed font-light">
                  Nossas reuniões de alinhamento são <strong>semanais ou quinzenais</strong>, adaptadas à sua agenda. O objetivo não é ocupar seu tempo com teorias, é destravar decisões práticas.
                </p>
             </div>
           </li>

           {/* Step 3 */}
           <li className="relative flex flex-col md:flex-row gap-8 md:gap-0 items-start md:items-center group">
             <div className="md:w-1/2 md:pr-24 text-left md:text-right order-2 md:order-1">
                <h3 className="text-3xl font-display font-bold mb-4 group-hover:text-brand-black/70 transition-colors">Escala em Camadas</h3>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed font-light">
                  Assim que um setor está "redondo" e rodando sozinho, iniciamos o contrato do próximo departamento. É um crescimento organizado, degrau por degrau.
                </p>
             </div>
             
             <div className="relative z-10 order-1 md:order-2 shrink-0">
               <div className="w-14 h-14 bg-white text-gray-400 rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-gray-200 group-hover:scale-110 group-hover:border-brand-accent group-hover:text-brand-black transition-all duration-300">
                 <RefreshCw size={24} />
               </div>
             </div>

             <div className="md:w-1/2 md:pl-24 order-3 hidden md:block" aria-hidden="true">
               <span className="text-[120px] font-display font-black text-gray-100 leading-none select-none group-hover:text-gray-200 transition-colors">03</span>
             </div>
           </li>
        </ol>

        {/* Areas of Action - Cards with Depth */}
        <div className="relative">
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12 border-b border-gray-100 pb-8">
            <div className="max-w-xl">
              <h3 className="text-3xl font-bold font-display text-brand-black mb-2">Por onde começamos?</h3>
              <p className="text-gray-700 leading-relaxed">
                Mapeamos os gargalos mais comuns e atacamos onde o ROI (Retorno sobre Investimento) é mais rápido.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-black opacity-60">
              <ArrowDown size={14} className="animate-bounce" /> Escolha sua prioridade
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1: Back-Office */}
            <article className="group relative bg-gray-50 rounded-2xl p-8 border border-transparent hover:border-gray-200 hover:bg-white hover:shadow-2xl hover:shadow-gray-200/50 hover:-translate-y-2 transition-all duration-500 ease-out h-full">
              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                <ArrowRight size={20} className="text-brand-black" />
              </div>
              <div className="mb-8 bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm border border-gray-200 group-hover:bg-brand-black group-hover:text-brand-accent group-hover:border-brand-black transition-all duration-300">
                <Layers size={28} strokeWidth={1.5} />
              </div>
              <h4 className="font-display font-bold text-2xl mb-3 text-brand-black">Back-Office</h4>
              <p className="text-sm text-gray-600 leading-relaxed border-t border-gray-200/50 pt-4 mt-4 group-hover:border-transparent transition-colors">
                Financeiro e administrativo transformados em suporte estratégico, eliminando planilhas manuais.
              </p>
            </article>
            
            {/* Card 2: Vendas */}
            <article className="group relative bg-gray-50 rounded-2xl p-8 border border-transparent hover:border-gray-200 hover:bg-white hover:shadow-2xl hover:shadow-gray-200/50 hover:-translate-y-2 transition-all duration-500 ease-out h-full">
              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                <ArrowRight size={20} className="text-brand-black" />
              </div>
              <div className="mb-8 bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm border border-gray-200 group-hover:bg-brand-black group-hover:text-brand-accent group-hover:border-brand-black transition-all duration-300">
                 <ShoppingCart size={28} strokeWidth={1.5} />
              </div>
              <h4 className="font-display font-bold text-2xl mb-3 text-brand-black">Comercial</h4>
              <p className="text-sm text-gray-600 leading-relaxed border-t border-gray-200/50 pt-4 mt-4 group-hover:border-transparent transition-colors">
                Do lead ao pós-venda. Implementação de CRM e playbooks de negociação para conversão.
              </p>
            </article>

            {/* Card 3: Pessoas */}
            <article className="group relative bg-gray-50 rounded-2xl p-8 border border-transparent hover:border-gray-200 hover:bg-white hover:shadow-2xl hover:shadow-gray-200/50 hover:-translate-y-2 transition-all duration-500 ease-out h-full">
              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                <ArrowRight size={20} className="text-brand-black" />
              </div>
              <div className="mb-8 bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm border border-gray-200 group-hover:bg-brand-black group-hover:text-brand-accent group-hover:border-brand-black transition-all duration-300">
                 <Users size={28} strokeWidth={1.5} />
              </div>
              <h4 className="font-display font-bold text-2xl mb-3 text-brand-black">Pessoas</h4>
              <p className="text-sm text-gray-600 leading-relaxed border-t border-gray-200/50 pt-4 mt-4 group-hover:border-transparent transition-colors">
                Processos de contratação, Onboarding estruturado e retenção de talentos chave.
              </p>
            </article>

            {/* Card 4: Compras */}
            <article className="group relative bg-gray-50 rounded-2xl p-8 border border-transparent hover:border-gray-200 hover:bg-white hover:shadow-2xl hover:shadow-gray-200/50 hover:-translate-y-2 transition-all duration-500 ease-out h-full">
              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                <ArrowRight size={20} className="text-brand-black" />
              </div>
              <div className="mb-8 bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm border border-gray-200 group-hover:bg-brand-black group-hover:text-brand-accent group-hover:border-brand-black transition-all duration-300">
                 <Briefcase size={28} strokeWidth={1.5} />
              </div>
              <h4 className="font-display font-bold text-2xl mb-3 text-brand-black">Compras</h4>
              <p className="text-sm text-gray-600 leading-relaxed border-t border-gray-200/50 pt-4 mt-4 group-hover:border-transparent transition-colors">
                Otimização de estoque, homologação de fornecedores e melhor gestão do capital de giro.
              </p>
            </article>
          </div>
        </div>

      </div>
    </section>
  );
};