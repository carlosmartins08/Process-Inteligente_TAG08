import React from 'react';
import { CheckCircle2, Ban, ShieldAlert, Zap, TrendingUp, AlertTriangle } from 'lucide-react';

export const TargetAudience: React.FC = () => {
  return (
    <section className="py-32 px-4 bg-brand-black relative overflow-hidden border-t border-white/5" id="target-audience">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[size:40px_40px] bg-grid-pattern opacity-[0.03] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-accent/5 rounded-full blur-[150px] pointer-events-none opacity-50"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12 border-b border-white/5 pb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-brand-accent bg-brand-accent/5 border border-brand-accent/20 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold mb-6">
              <Zap size={12} /> Fit de Negócio
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 leading-[0.9] tracking-tight">
              Para quem é a <br/>
              <span className="text-gray-500">TAG08 Process?</span>
            </h2>
            <p className="text-gray-400 text-lg md:text-xl font-light max-w-2xl leading-relaxed">
              O sucesso da nossa metodologia depende de um alinhamento total. <br className="hidden md:block"/>
              Não entregamos apenas consultoria, entregamos <strong className="text-white">ordem e escala.</strong>
            </p>
          </div>

          <div className="hidden lg:flex gap-8 border-l border-white/10 pl-8 h-fit">
             <div className="text-center">
                <span className="block text-2xl font-bold text-white font-display">95%</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest">Aprovação SEBRAE</span>
             </div>
             <div className="text-center">
                <span className="block text-2xl font-bold text-white font-display">2/12</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest">Vagas/Mês</span>
             </div>
          </div>
        </div>

        {/* Central Non-Negotiable Alert */}
        <div className="mb-20 group relative">
           <div className="absolute -inset-1 bg-gradient-to-r from-red-500/10 via-orange-500/20 to-red-500/10 rounded-2xl blur-xl opacity-40 group-hover:opacity-60 transition duration-1000"></div>
           <div className="relative bg-[#0A0A0A] border border-orange-500/20 rounded-2xl p-8 md:p-12 flex flex-col lg:flex-row gap-10 items-center overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 blur-[100px] rounded-full pointer-events-none"></div>
              
              <div className="shrink-0">
                 <div className="w-20 h-20 bg-orange-500/10 rounded-2xl flex items-center justify-center border border-orange-500/20 shadow-[0_0_30px_rgba(249,115,22,0.15)] animate-pulse-slow">
                    <ShieldAlert className="text-orange-500 w-10 h-10" />
                 </div>
              </div>

              <div className="flex-1 text-center lg:text-left">
                 <h3 className="text-2xl md:text-3xl font-bold text-white font-display mb-4">
                   Requisito Não-Negociável: <span className="text-orange-500">A Presença do Dono.</span>
                 </h3>
                 <p className="text-gray-400 leading-relaxed text-sm md:text-lg border-white/10 lg:border-l lg:pl-10">
                   Nossa consultoria é <strong className="text-white">estratégica e executiva</strong>. Se você busca uma empresa para "jogar o problema e sumir", não somos para você. Precisamos do tomador de decisão à mesa para destravar a cultura da empresa e garantir a implementação.
                 </p>
              </div>
           </div>
        </div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Approved Profile - "THE IDEAL" */}
          <div className="bg-gradient-to-br from-[#0A0A0A] to-[#050505] border border-brand-accent/20 rounded-3xl p-8 md:p-14 relative overflow-hidden group hover:border-brand-accent/50 transition-all duration-500 shadow-2xl">
             <div className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-10 transition-all duration-700">
                <CheckCircle2 size={300} className="text-brand-accent" />
             </div>
             
             <div className="relative z-10">
                <div className="flex items-center gap-5 mb-12">
                   <div className="w-14 h-14 rounded-2xl bg-brand-accent text-brand-black flex items-center justify-center shadow-[0_0_30px_rgba(221,248,29,0.3)]">
                      <CheckCircle2 size={32} strokeWidth={2.5} />
                   </div>
                   <div>
                     <h3 className="text-3xl font-black text-white font-display uppercase tracking-tight">Perfil Aprovado</h3>
                     <span className="text-[10px] text-brand-accent font-bold tracking-[0.3em] uppercase">Rumo à Autogestão</span>
                   </div>
                </div>

                <ul className="space-y-10">
                  <li className="flex gap-6 group/item">
                    <div className="shrink-0 w-px h-12 bg-gradient-to-b from-brand-accent to-transparent"></div>
                    <div>
                      <h4 className="text-white font-bold text-lg mb-2 group-hover/item:text-brand-accent transition-colors flex items-center gap-2">
                        Busca Escala sem Caos
                      </h4>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        Entende que para dobrar o faturamento não precisa dobrar o seu cansaço, mas sim a eficiência dos processos.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-6 group/item">
                    <div className="shrink-0 w-px h-12 bg-gradient-to-b from-brand-accent to-transparent"></div>
                    <div>
                      <h4 className="text-white font-bold text-lg mb-2 group-hover/item:text-brand-accent transition-colors flex items-center gap-2">
                        Foco em Padronização
                      </h4>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        Deseja que qualquer colaborador consiga entregar o mesmo nível de excelência, independente de "talento individual".
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-6 group/item">
                    <div className="shrink-0 w-px h-12 bg-gradient-to-b from-brand-accent to-transparent"></div>
                    <div>
                      <h4 className="text-white font-bold text-lg mb-2 group-hover/item:text-brand-accent transition-colors flex items-center gap-2">
                        Valoriza a Gestão à Vista
                      </h4>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        Quer olhar para um dashboard e saber exatamente onde está o gargalo sem precisar perguntar a ninguém.
                      </p>
                    </div>
                  </li>
                </ul>
             </div>
          </div>

          {/* Incompatible Profile - "THE NO-GO" */}
          <div className="bg-[#050505] border border-white/5 rounded-3xl p-8 md:p-14 relative overflow-hidden group hover:border-red-900/40 transition-all duration-500 opacity-80 hover:opacity-100">
             <div className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-10 transition-all duration-700">
                <Ban size={300} className="text-red-500" />
             </div>
             
             <div className="relative z-10">
                <div className="flex items-center gap-5 mb-12">
                   <div className="w-14 h-14 rounded-2xl bg-white/5 text-gray-500 flex items-center justify-center border border-white/10 group-hover:border-red-500/30 group-hover:text-red-500 transition-all">
                      <Ban size={32} strokeWidth={2.5} />
                   </div>
                   <div>
                     <h3 className="text-3xl font-black text-gray-400 font-display uppercase tracking-tight group-hover:text-white transition-colors">Perfil Incompatível</h3>
                     <span className="text-[10px] text-gray-600 font-bold tracking-[0.3em] uppercase">Operação Travada</span>
                   </div>
                </div>

                <ul className="space-y-10">
                  <li className="flex gap-6 group/item opacity-60 group-hover:opacity-100 transition-opacity">
                    <div className="shrink-0 w-px h-12 bg-gradient-to-b from-gray-700 to-transparent"></div>
                    <div>
                      <h4 className="text-gray-400 font-bold text-lg mb-2 group-hover/item:text-red-400 transition-colors">Busca por "Milagre"</h4>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Acredita que um software novo sozinho vai resolver a falta de cultura ou de liderança da empresa.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-6 group/item opacity-60 group-hover:opacity-100 transition-opacity">
                    <div className="shrink-0 w-px h-12 bg-gradient-to-b from-gray-700 to-transparent"></div>
                    <div>
                      <h4 className="text-gray-400 font-bold text-lg mb-2 group-hover/item:text-red-400 transition-colors">Apego ao Centralismo</h4>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Prefere conferir tudo pessoalmente e tem receio de dar autonomia aos líderes e gestores.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-6 group/item opacity-60 group-hover:opacity-100 transition-opacity">
                    <div className="shrink-0 w-px h-12 bg-gradient-to-b from-gray-700 to-transparent"></div>
                    <div>
                      <h4 className="text-gray-400 font-bold text-lg mb-2 group-hover/item:text-red-400 transition-colors">Aversão ao Método</h4>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Considera processos como "burocracia desnecessária" e prefere manter a gestão no improviso.
                      </p>
                    </div>
                  </li>
                </ul>
                
                <div className="mt-12 p-4 bg-red-500/5 border border-red-500/10 rounded-xl flex items-start gap-3">
                   <AlertTriangle className="text-red-500 shrink-0 mt-0.5" size={16} />
                   <p className="text-[10px] text-gray-500 leading-relaxed">
                     Se você se identifica com os pontos acima, sugerimos não solicitar o diagnóstico agora para não gerar frustração em ambos os lados.
                   </p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};