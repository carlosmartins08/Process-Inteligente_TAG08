import React, { useState, useEffect } from 'react';
import { Calculator as CalcIcon, TrendingDown, DollarSign, Info, Flame, ShieldCheck } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { Button } from './Button';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../contexts/LanguageContext';

type ChaosLevel = 'leve' | 'moderado' | 'critico';

export const Calculator: React.FC = () => {
  const { t } = useLanguage();
  const [employees, setEmployees] = useState(8);
  const [avgCost, setAvgCost] = useState(4500);
  const [chaosLevel, setChaosLevel] = useState<ChaosLevel>('moderado');

  const [monthlyWaste, setMonthlyWaste] = useState(0);
  const [yearlyWaste, setYearlyWaste] = useState(0);
  const [totalPayroll, setTotalPayroll] = useState(0);

  const [highlightEmployees, setHighlightEmployees] = useState(false);
  const [highlightCost, setHighlightCost] = useState(false);

  const chaosOptions = {
    leve: { label: 'Leve', desc: 'Alguns retrabalhos, mas flui.', factor: 0.15, color: '#FACC15' },
    moderado: { label: 'Moderado', desc: 'Dependência de heróis e dúvidas.', factor: 0.30, color: '#FB923C' },
    critico: { label: 'Crítico', desc: 'Apagamos incêndio todo dia.', factor: 0.45, color: '#EF4444' }
  };

  useEffect(() => {
    const payroll = employees * avgCost;
    setTotalPayroll(payroll);
    const factor = chaosOptions[chaosLevel].factor;
    const wasteMonth = payroll * factor;
    setMonthlyWaste(wasteMonth);
    setYearlyWaste(wasteMonth * 12);
  }, [employees, avgCost, chaosLevel]);

  useEffect(() => {
    setHighlightEmployees(true);
    const timer = setTimeout(() => setHighlightEmployees(false), 200);
    return () => clearTimeout(timer);
  }, [employees]);

  useEffect(() => {
    setHighlightCost(true);
    const timer = setTimeout(() => setHighlightCost(false), 200);
    return () => clearTimeout(timer);
  }, [avgCost]);

  const formatCurrency = (val: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  const chartData = [
    { name: 'Produtivo', value: Math.max(0, totalPayroll - monthlyWaste) },
    { name: 'Desperdício', value: monthlyWaste },
  ];
  const chartColors = ['#2C2C2C', chaosOptions[chaosLevel].color];

  return (
    <section id="calculadora" className="py-24 px-4 bg-brand-black border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 relative z-10">
          <div className="inline-flex items-center gap-2 text-brand-accent font-bold uppercase tracking-widest text-xs mb-2">
            <Flame size={16} className="text-red-500" /> CALCULADORA DE DESPERDÍCIO
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
            Sua empresa está <br />
            <span className="text-red-500">queimando dinheiro?</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            A falta de processos consome até 45% da sua produtividade. <br />
            Descubra o impacto financeiro do caos no seu caixa mensal.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start relative z-10">
          <div className="lg:col-span-5 space-y-8 bg-brand-dark/50 p-6 rounded-xl border border-white/5">
            <div>
              <label htmlFor="team-size-range" className="block text-sm font-bold text-gray-300 mb-4 flex justify-between items-center">
                <span>Tamanho da Equipe</span>
                <span className={`font-mono transition-all duration-200 inline-block px-2 py-0.5 rounded ${highlightEmployees ? 'text-white bg-brand-accent/20 scale-110' : 'text-brand-accent'}`}>
                  {employees} pessoas
                </span>
              </label>
              <input
                id="team-size-range"
                type="range"
                min="2"
                max="50"
                value={employees}
                onChange={(e) => setEmployees(Number(e.target.value))}
                className="w-full accent-brand-accent h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                aria-valuemin={2}
                aria-valuemax={50}
                aria-valuenow={employees}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="avg-cost-input" className="text-sm font-bold text-gray-300">Custo Médio p/ Colaborador</label>
                <Info size={14} className="text-gray-500 hover:text-brand-accent cursor-help" />
              </div>
              <div className={`relative transition-transform duration-200 ${highlightCost ? 'scale-[1.02]' : 'scale-100'}`}>
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" aria-hidden="true">R$</span>
                <input
                  id="avg-cost-input"
                  type="number"
                  value={avgCost}
                  onChange={(e) => setAvgCost(Number(e.target.value))}
                  className="w-full bg-brand-black border border-white/20 focus:border-brand-accent rounded-lg p-3 pl-10 text-white outline-none font-mono"
                  placeholder="0,00"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-300 mb-4">Nível de Caos Operacional</label>
              <div className="grid gap-3" role="radiogroup" aria-label="Nível de caos operacional">
                {(Object.entries(chaosOptions) as [ChaosLevel, typeof chaosOptions['leve']][]).map(([key, option]) => (
                  <button
                    key={key}
                    onClick={() => setChaosLevel(key)}
                    role="radio"
                    aria-checked={chaosLevel === key}
                    className={`text-left p-4 rounded-lg border transition-all duration-300 flex items-start gap-3 ${chaosLevel === key ? 'bg-white/10 border-brand-accent/50 scale-[1.02]' : 'bg-transparent border-white/10 hover:border-white/30 text-gray-500'}`}
                  >
                    <div className={`mt-1 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${chaosLevel === key ? `border-[${option.color}]` : 'border-gray-600'}`}>
                      {chaosLevel === key && <div className="w-2 h-2 rounded-full" style={{ backgroundColor: option.color }}></div>}
                    </div>
                    <div>
                      <span className="block font-bold uppercase tracking-wider text-xs mb-1" style={{ color: chaosLevel === key ? option.color : '#666' }}>{option.label}</span>
                      <span className={`text-sm ${chaosLevel === key ? 'text-white' : 'text-gray-500'}`}>{option.desc}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-brand-dark border border-red-900/30 rounded-xl p-8 relative overflow-hidden group min-h-[300px]">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <span className="flex items-center gap-2 text-red-500 text-xs font-bold uppercase tracking-wider mb-2">
                    <TrendingDown size={14} /> DINHEIRO PERDIDO
                  </span>
                  <p className="text-4xl md:text-5xl font-display font-bold text-white mb-1">
                    {formatCurrency(monthlyWaste)}<span className="text-lg text-gray-500 font-sans font-normal">/mês</span>
                  </p>
                  <p className="text-sm text-gray-400">Total anual desperdiçado: <strong className="text-white">{formatCurrency(yearlyWaste)}</strong></p>
                </div>

                {/* FIX: Use aspect to ensure Recharts always has a dimension on mount */}
                <div className="w-full min-w-[200px] relative">
                  <ResponsiveContainer width="100%" aspect={1.2}>
                    <PieChart>
                      <Pie data={chartData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value" stroke="none">
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={chartColors[index]} />
                        ))}
                      </Pie>
                      <RechartsTooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #333', color: '#fff' }} formatter={(value: number) => formatCurrency(value)} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                    <span className="text-[10px] text-gray-500 uppercase font-bold block">Fuga</span>
                    <span className="text-xs font-bold text-red-500">{Math.round(chaosOptions[chaosLevel].factor * 100)}%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-brand-accent/10 to-transparent border border-brand-accent/30 rounded-xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/3 -translate-y-1/3">
                <BrandLogo variant="icon" className="w-64 h-64 text-brand-accent" color="lime" />
              </div>
              <div className="space-y-6 relative z-10">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    Plano Estrutural <BrandLogo variant="full" className="h-5" /> <span className="text-brand-accent">+ SEBRAE</span>
                  </h3>
                  <p className="text-sm text-gray-400">Substitua o caos por um departamento rodando 100% estruturado.</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-brand-black/50 p-4 rounded border border-brand-accent/20">
                    <span className="block text-xs text-gray-400 uppercase tracking-wider mb-1">Seu Investimento</span>
                    <span className="block text-3xl font-bold text-brand-accent">R$ 3.840,00</span>
                    <span className="text-[10px] text-gray-500">Subsidiado em 70%</span>
                  </div>
                  <div className="bg-brand-black/50 p-4 rounded border border-white/10 flex flex-col justify-center">
                    <span className="block text-xs text-gray-400 uppercase tracking-wider mb-1">Projeto Completo</span>
                    <span className="block text-xl font-bold text-white">R$ 12.800,00</span>
                    <span className="text-[10px] text-gray-500">Direcionado p/ Operação</span>
                  </div>
                </div>
                <Button onClick={() => document.getElementById('sebrae-offer')?.scrollIntoView({ behavior: 'smooth' })} fullWidth>
                  ESTANCAR PREJUÍZO AGORA
                </Button>
                <div className="mt-4 flex items-center gap-3 p-3 rounded-lg border border-brand-accent/10 bg-brand-accent/5">
                  <ShieldCheck size={16} className="text-brand-accent" />
                  <p className="text-[10px] text-gray-400">Consultoria homologada pelo SEBRAE. Sigilo garantido.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};