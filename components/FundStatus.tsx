import React from 'react';
import { Hourglass, AlertTriangle, CalendarClock, TrendingDown, ArrowRight, Calendar } from 'lucide-react';
import { Button } from './Button';

export const FundStatus: React.FC = () => {
  const today = new Date();
  const currentMonthIndex = today.getMonth(); // 0 = Jan, 11 = Dec
  // Capitalizar primeira letra do mês
  const currentMonthName = today.toLocaleString('pt-BR', { month: 'long' }).replace(/^\w/, (c) => c.toUpperCase());

  // Definição da Deadline: Outubro (Mês 9)
  const deadlineMonthIndex = 9;

  // Cálculos de Tempo
  const isPastDeadline = currentMonthIndex >= deadlineMonthIndex;
  const monthsRemaining = isPastDeadline ? 0 : deadlineMonthIndex - currentMonthIndex;

  // Ciclo de projeto = 2 meses. Arredondamos para baixo para ser conservador.
  const cyclesRemaining = Math.floor(monthsRemaining / 2);

  // Posição da barra de progresso (0 a 100% do ano)
  const progressPercentage = Math.min(100, Math.max(5, (currentMonthIndex / 11) * 100));

  return (
    <section className="py-20 px-4 bg-[#080808] border-t border-white/5 relative overflow-hidden">
      {/* Background Warning Stripes */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-50"></div>

      <div className="max-w-5xl mx-auto relative z-10">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Lado Esquerdo: A Lógica da Escassez */}
          <div>
            <div className="inline-flex items-center gap-2 text-red-500 bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold mb-6 animate-pulse">
              <Hourglass size={12} /> Recurso Finito
            </div>

            <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Estamos em {currentMonthName}. <br />
              <span className="text-red-500">O dinheiro acaba em Outubro.</span>
            </h2>

            <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
              O orçamento do Sebraetec é anual e finito. Historicamente, a verba se esgota no mês 10.
              {monthsRemaining > 0 ? (
                <> Você tem apenas <strong>{monthsRemaining} meses</strong> de janela operacional segura este ano.</>
              ) : (
                <> Estamos na <strong>zona crítica</strong> de final de ano. As vagas remanescentes são extremamente disputadas.</>
              )}
            </p>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8">
              <h4 className="text-white font-bold flex items-center gap-2 mb-3">
                <CalendarClock className="text-brand-accent" size={20} />
                A Matemática do Tempo
              </h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full mt-2 shrink-0"></div>
                  <span>Cada projeto de consultoria dura em média <strong>2 meses</strong>.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full mt-2 shrink-0"></div>
                  <span>Considerando o início imediato em <strong>{currentMonthName}</strong>...</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 shrink-0"></div>
                  <span className="text-white">
                    {cyclesRemaining > 0
                      ? `Conclusão: Você ainda consegue rodar ${cyclesRemaining} ciclo${cyclesRemaining > 1 ? 's' : ''} completo${cyclesRemaining > 1 ? 's' : ''} antes da verba secar.`
                      : "Conclusão: Não há mais margem para erro. É necessário iniciar imediatamente para garantir o último ciclo do ano."}
                  </span>
                </li>
              </ul>
            </div>

            <Button
              variant="secondary"
              onClick={() => document.getElementById('sebrae-offer')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full md:w-auto shadow-[0_0_20px_rgba(220,38,38,0.2)] hover:shadow-[0_0_30px_rgba(220,38,38,0.4)]"
            >
              GARANTIR MINHA COTA AGORA <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Lado Direito: Visualização Gráfica Dinâmica */}
          <div className="relative">

            {/* Card Visual */}
            <div className="bg-[#0F0F0F] border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">

              {/* Header Gráfico */}
              <div className="flex justify-between items-end mb-8">
                <div>
                  <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">Status do Fundo {today.getFullYear()}</span>
                  <span className="text-2xl font-bold text-white flex items-center gap-2">
                    Disponibilidade
                    <span className="flex h-2 w-2 relative">
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isPastDeadline ? 'bg-red-600' : 'bg-green-500'}`}></span>
                      <span className={`relative inline-flex rounded-full h-2 w-2 ${isPastDeadline ? 'bg-red-600' : 'bg-green-500'}`}></span>
                    </span>
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-red-500 font-mono font-bold text-xl flex items-center gap-1 justify-end">
                    <TrendingDown size={20} /> Alta Demanda
                  </span>
                </div>
              </div>

              {/* Barra de Progresso do Ano Dinâmica */}
              <div className="space-y-2 mb-10">
                <div className="flex justify-between text-[10px] font-bold uppercase text-gray-500 tracking-widest">
                  <span>Jan</span>
                  <span className="hidden md:inline">Jun</span>
                  <span className="text-red-500">Out (Deadline)</span>
                  <span>Dez</span>
                </div>
                <div className="h-4 bg-gray-800 rounded-full overflow-hidden relative">
                  {/* Zona Segura (Até Outubro/75%) */}
                  <div className="absolute left-0 top-0 bottom-0 w-[75%] bg-gradient-to-r from-brand-accent to-yellow-500 opacity-80"></div>
                  {/* Zona de Risco (Outubro em diante) */}
                  <div className="absolute left-[75%] top-0 bottom-0 w-[25%] bg-red-900/40 pattern-diagonal-lines"></div>

                  {/* Marcador Atual Dinâmico */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_white] z-20 transition-all duration-1000"
                    style={{ left: `${progressPercentage}%` }}
                  ></div>

                  {/* Área Já Consumida (Cinza escuro overlay) */}
                  <div
                    className="absolute top-0 bottom-0 left-0 bg-black/60 z-10 transition-all duration-1000"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>

                <div className="flex justify-between items-center mt-2">
                  <p className="text-[10px] text-brand-accent flex items-center gap-1">
                    <Calendar size={10} /> Você está aqui ({currentMonthName})
                  </p>
                  <p className="text-[10px] text-gray-400 text-right">
                    *Ref. Histórico orçamentário.
                  </p>
                </div>
              </div>

              {/* Timeline de Ciclos Restantes */}
              <div className="space-y-4">
                <h5 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
                  O Custo da Espera
                </h5>

                {/* Cenário 1: Começando Hoje */}
                <div className="group">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-brand-accent font-bold">Começando em {currentMonthName}</span>
                    <span className="text-brand-accent font-mono">{cyclesRemaining} Ciclo{cyclesRemaining !== 1 && 's'} Possíveis</span>
                  </div>
                  <div className="flex gap-1 h-3">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-sm transition-all ${i < cyclesRemaining
                            ? 'bg-brand-accent opacity-100'
                            : 'bg-gray-800 opacity-30 border border-dashed border-gray-600'
                          }`}
                      ></div>
                    ))}
                  </div>
                </div>

                {/* Cenário 2: Esperando 2 Meses */}
                <div className="group opacity-60">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400">Adiar por +2 meses</span>
                    <span className="text-red-400 font-mono">
                      {Math.max(0, cyclesRemaining - 1)} Ciclo{Math.max(0, cyclesRemaining - 1) !== 1 && 's'}
                    </span>
                  </div>
                  <div className="flex gap-1 h-3 relative">
                    {/* O primeiro bloco vira "Perdido" */}
                    <div className="flex-1 bg-transparent border border-red-500/50 rounded-sm flex items-center justify-center">
                      <AlertTriangle size={8} className="text-red-500" />
                    </div>

                    {/* O restante dos blocos */}
                    {[...Array(3)].map((_, i) => {
                      const remainingAfterDelay = Math.max(0, cyclesRemaining - 1);
                      return (
                        <div
                          key={i}
                          className={`flex-1 rounded-sm ${i < remainingAfterDelay
                              ? 'bg-gray-500'
                              : 'bg-gray-800 opacity-20'
                            }`}
                        ></div>
                      );
                    })}
                  </div>
                </div>

              </div>

            </div>

            {/* Aviso Flutuante */}
            <div className="absolute -bottom-6 -right-6 md:right-[-20px] bg-red-600 text-white text-xs font-bold p-4 rounded-lg shadow-xl max-w-[200px] hidden md:block animate-bounce">
              <div className="absolute -top-1 left-4 w-3 h-3 bg-red-600 rotate-45"></div>
              A janela de oportunidade está fechando.
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};