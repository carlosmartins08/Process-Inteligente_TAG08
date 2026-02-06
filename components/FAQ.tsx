import React, { useState } from 'react';
import { Plus, Minus, MessageCircle, HelpCircle, ArrowRight } from 'lucide-react';

const questions = [
  {
    id: '01',
    question: "Como funciona o subsídio do SEBRAE?",
    answer: "O SEBRAE custeia até 70% do valor do projeto de consultoria tecnológica para micro e pequenas empresas através do programa Sebraetec. A TAG08 é uma prestadora credenciada oficial. Nós elaboramos o projeto, submetemos para aprovação e, uma vez aprovado, o SEBRAE paga a maior parte diretamente a nós. Você arca apenas com os 30% restantes."
  },
  {
    id: '02',
    question: "A consultoria vai engessar minha empresa?",
    answer: "Pelo contrário. O caos engessa; processos libertam. Criamos padrões apenas para o que é rotineiro e repetitivo, automatizando ou delegando essas tarefas. Isso libera sua carga mental e a da sua equipe para focar no que exige criatividade e estratégia. O objetivo é fluidez, não burocracia."
  },
  {
    id: '03',
    question: "Preciso ter uma equipe grande para contratar?",
    answer: "Não. Na verdade, o momento crítico para processos é quando a empresa tem entre 5 e 20 funcionários. É nessa fase que o dono deixa de conseguir supervisionar tudo no 'olho'. Criamos a estrutura necessária para que você possa crescer para 50 ou 100 pessoas sem que a operação colapse."
  },
  {
    id: '04',
    question: "Quanto tempo demora para ver resultados?",
    answer: "Nossa metodologia é focada em 'Quick Wins' (Vitórias Rápidas). Na primeira quinzena já implementamos travas de segurança e correções imediatas. A estruturação completa de um departamento (ex: Comercial ou Financeiro) leva, em média, de 45 a 60 dias para rodar sozinho."
  },
  {
    id: '05',
    question: "O que acontece se o Sebrae não aprovar?",
    answer: "Temos uma taxa de aprovação superior a 95% porque fazemos uma pré-análise rigorosa antes da submissão. Caso sua empresa não seja elegível por algum motivo fiscal, oferecemos condições especiais de parcelamento direto ou adaptamos o escopo para um formato pocket que caiba no seu orçamento."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Primeiro item aberto por padrão

  return (
    <section className="py-32 px-4 bg-brand-black border-t border-white/5 relative overflow-hidden" id="faq">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full bg-[size:60px_60px] bg-grid-pattern opacity-[0.03] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* LEFT COLUMN: Sticky Header & Support CTA */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
            <div className="inline-flex items-center gap-2 text-brand-accent border border-brand-accent/20 bg-brand-accent/5 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold mb-6">
              <HelpCircle size={12} /> Knowledge Base
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Perguntas <br/>
              <span className="text-gray-500">Frequentes.</span>
            </h2>
            
            <p className="text-gray-400 text-sm leading-relaxed mb-8 border-l border-white/10 pl-4">
              Transparência radical é um dos nossos pilares. Entenda os detalhes antes de dar o próximo passo.
            </p>

            {/* Support Card */}
            <div className="bg-[#0A0A0A] border border-white/10 rounded-xl p-6 relative overflow-hidden group hover:border-brand-accent/30 transition-all duration-300">
               <div className="absolute inset-0 bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               
               <div className="relative z-10">
                 <div className="w-10 h-10 bg-brand-accent rounded-lg flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(221,248,29,0.2)] text-brand-black">
                    <MessageCircle size={20} />
                 </div>
                 <h4 className="text-white font-bold mb-2">Ainda com dúvida?</h4>
                 <p className="text-xs text-gray-500 mb-4">
                   Nossa equipe de consultores está disponível no WhatsApp para responder questões específicas do seu nicho.
                 </p>
                 <a 
                   href="https://wa.me/5583998868882" 
                   target="_blank"
                   rel="noopener noreferrer"
                   className="text-brand-accent text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:gap-3 transition-all"
                 >
                   Falar com Consultor <ArrowRight size={14} />
                 </a>
               </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Accordion List */}
          <div className="lg:col-span-8 space-y-4">
            {questions.map((q, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index} 
                  className={`group border rounded-xl transition-all duration-500 overflow-hidden ${
                    isOpen 
                      ? 'bg-brand-dark border-brand-accent/50 shadow-[0_0_30px_rgba(221,248,29,0.05)]' 
                      : 'bg-transparent border-white/10 hover:border-white/20 hover:bg-white/[0.02]'
                  }`}
                >
                  <button
                    className="w-full flex items-start gap-4 p-6 md:p-8 text-left focus:outline-none"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <span className={`text-sm font-mono font-bold pt-1 transition-colors duration-300 ${isOpen ? 'text-brand-accent' : 'text-gray-600'}`}>
                      {q.id}
                    </span>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start gap-4">
                        <span className={`font-display font-bold text-lg md:text-xl transition-colors duration-300 ${isOpen ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                          {q.question}
                        </span>
                        <div className={`shrink-0 transition-transform duration-500 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                          {isOpen ? (
                            <Minus className="text-brand-accent" size={20} />
                          ) : (
                            <Plus className="text-gray-500 group-hover:text-white" size={20} />
                          )}
                        </div>
                      </div>

                      {/* Animated Content Wrapper */}
                      <div 
                        className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${
                          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        }`}
                      >
                        <div className="overflow-hidden">
                          {/* Inner content with Slide Up + Fade In animation */}
                          <p className={`
                            text-gray-400 leading-relaxed text-sm md:text-base border-t border-white/5 pt-4 mt-4
                            transform transition-all duration-500 ease-out
                            ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
                          `}>
                            {q.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};