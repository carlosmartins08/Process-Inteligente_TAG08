import React, { useState } from 'react';
import { Button } from './Button';
import { Check, ArrowRight, Calculator, FileCheck, Ticket, AlertTriangle, Building2, Scale, Coins, Info, ShieldCheck, ScrollText, Ban, Target } from 'lucide-react';

type Step = 'intro' | 'doc_type' | 'legal_nature' | 'revenue' | 'investment' | 'result_success' | 'result_fail';

export const SebraeOffer: React.FC = () => {
  const [step, setStep] = useState<Step>('intro');
  const [loading, setLoading] = useState(false);
  const [failReason, setFailReason] = useState('');
  const [projectValue, setProjectValue] = useState(12800); // Valor padrão solicitado

  const getProgress = () => {
    switch (step) {
      case 'intro': return 0;
      case 'doc_type': return 25;
      case 'legal_nature': return 50;
      case 'revenue': return 75;
      case 'result_success':
      case 'result_fail': return 100;
      default: return 0;
    }
  };

  const handleNext = (nextStep: Step, delay: number = 600) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(nextStep);
    }, delay);
  };

  const handleFail = (reason: string) => {
    setFailReason(reason);
    handleNext('result_fail');
  };

  const reset = () => {
    setStep('intro');
    setFailReason('');
  };

  const formatCurrency = (val: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  const subsidyAmount = projectValue * 0.70;
  const clientAmount = projectValue * 0.30;

  return (
    <section id="sebrae-offer" className="py-32 px-4 bg-[#050505] relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20 border-b border-white/10 pb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-brand-accent border border-brand-accent/20 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold mb-6">
              <Ticket size={12} /> SEBRAETEC ATIVO
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white leading-[1.1]">
              O projeto completo <br />
              <span className="text-gray-500">custa R$ 12.800,00.</span>
            </h2>
          </div>
          <div className="max-w-md text-gray-400 text-xs md:text-sm leading-relaxed border-l border-white/10 pl-6">
            <p>
              Substitua o caos por estratégia pagando apenas 30% do valor integral. <br />
              A TAG08 viabiliza o subsídio para empresas elegíveis estruturarem seus processos críticos em média por 2 meses.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-20">
          <div className="lg:col-span-5 h-full hidden lg:block">
            <div className="bg-[#0A0A0A] border border-white/10 rounded-xl overflow-hidden relative h-full flex flex-col min-h-[500px]">
              <div className="bg-white/5 p-6 border-b border-white/10">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                  <Target size={14} className="text-brand-accent" /> Filtro de Elegibilidade
                </span>
              </div>

              <div className="p-6 space-y-6 flex-1">
                <div className="group">
                  <h4 className="text-white font-bold mb-2 flex items-center gap-2 text-sm">
                    <Building2 size={14} className="text-brand-accent" /> Porte Empresarial
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Exclusivo para Micro e Pequenas Empresas (Faturamento até <strong>R$ 4,8 Milhões</strong>). CNPJ deve estar ativo e regular.
                  </p>
                </div>
                <div className="h-px bg-white/5"></div>
                <div className="group">
                  <h4 className="text-white font-bold mb-2 flex items-center gap-2 text-sm">
                    <Coins size={14} className="text-brand-accent" /> Subsídio Direto
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    O fundo SEBRAE cobre <strong>70% do custo total</strong> (R$ 8.960,00). Sua empresa investe apenas a contrapartida de 30% (R$ 3.840,00, variando conforme escopo).
                  </p>
                </div>
                <div className="h-px bg-white/5"></div>
                <div className="group">
                  <h4 className="text-white font-bold mb-2 flex items-center gap-2 text-sm">
                    <AlertTriangle size={14} className="text-red-500" /> Este projeto não é para todos
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Empresas sem CNPJ (Apenas CPF), ONGs, Associações ou Médio/Grande porte não são elegíveis ao subsídio do programa Sebraetec.
                  </p>
                </div>
              </div>
              <div className="p-4 bg-brand-accent/5 border-t border-brand-accent/10 text-center">
                <p className="text-[10px] text-gray-400">
                  *Análise técnica obrigatória antes da submissão do projeto.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="bg-[#0F0F0F] rounded-2xl border border-white/10 relative overflow-hidden flex flex-col min-h-[500px]">
              <div className="w-full h-1 bg-white/5">
                <div className="h-full bg-brand-accent transition-all duration-500" style={{ width: `${getProgress()}%` }}></div>
              </div>

              <div className="p-8 md:p-10 border-b border-white/5 flex justify-between items-center">
                <h3 className="font-display text-2xl font-bold text-white flex items-center gap-2">
                  <Calculator size={20} className="text-gray-500" />
                  Processo de Seleção
                </h3>
                {step !== 'intro' && (
                  <span className="text-[10px] font-mono text-gray-500 border border-gray-800 px-2 py-1 rounded">CHECK_V08</span>
                )}
              </div>

              <div className="p-8 md:p-12 flex-1 flex flex-col justify-center" aria-live="polite">
                {step === 'intro' && (
                  <div className="space-y-8 animate-fade-in max-w-lg mx-auto w-full">
                    <div className="text-center">
                      <h4 className="text-xl font-bold text-white mb-4">Verifique sua elegibilidade agora.</h4>
                      <p className="text-gray-400 text-sm leading-relaxed mb-8">
                        Apenas empresas com o perfil correto conseguem transformar o caos em estratégia com o benefício financeiro do SEBRAE.
                      </p>
                    </div>
                    <Button onClick={() => handleNext('doc_type')} className="w-full py-5 text-lg" aria-label="Iniciar Validação de Elegibilidade">
                      Iniciar Validação <ArrowRight size={18} />
                    </Button>
                  </div>
                )}

                {step === 'doc_type' && (
                  <div className="space-y-8 animate-fade-in">
                    <h3 className="text-xl md:text-2xl font-bold text-white text-center">Qual o documento da empresa?</h3>
                    <div className="space-y-3 max-w-md mx-auto w-full">
                      <button disabled={loading} onClick={() => handleNext('legal_nature')} className="w-full p-5 bg-white/5 border border-white/10 hover:border-brand-accent hover:bg-white/10 text-left text-sm font-bold text-white transition-all rounded-lg flex justify-between items-center group" aria-label="Validar com CNPJ">
                        CNPJ (Empresa Ativa) <FileCheck size={18} className="text-gray-500 group-hover:text-brand-accent" />
                      </button>
                      <button disabled={loading} onClick={() => handleFail('Apenas CPF não é elegível para o subsídio Sebraetec.')} className="w-full p-5 bg-white/5 border border-white/10 hover:border-red-500 hover:bg-red-500/10 text-left text-sm font-bold text-gray-400 hover:text-red-400 transition-all rounded-lg flex justify-between items-center group" aria-label="Validar com CPF (Não elegível)">
                        Apenas CPF (Pessoa Física) <ArrowRight size={18} className="opacity-0 group-hover:opacity-100" />
                      </button>
                    </div>
                  </div>
                )}

                {step === 'legal_nature' && (
                  <div className="space-y-8 animate-fade-in">
                    <h3 className="text-xl md:text-2xl font-bold text-white text-center">Qual a Natureza Jurídica?</h3>
                    <div className="grid grid-cols-1 gap-4 max-w-md mx-auto w-full">
                      <button disabled={loading} onClick={() => handleNext('revenue')} className="p-5 bg-white/5 border border-white/10 hover:border-brand-accent hover:bg-white/10 rounded-lg text-left group" aria-label="Empresa Comercial com fins lucrativos">
                        <span className="block text-white font-bold mb-1">Empresa Comercial (LTDA, MEI, EPP...)</span>
                        <span className="text-xs text-gray-500">Com fins lucrativos</span>
                      </button>
                      <button disabled={loading} onClick={() => handleFail('ONGs e Associações não são atendidas neste programa.')} className="p-5 bg-white/5 border border-white/10 hover:border-red-500 hover:bg-red-500/10 rounded-lg text-left group" aria-label="Associação ou ONG sem fins lucrativos">
                        <span className="block text-gray-300 font-bold mb-1">Associação / ONG / Público</span>
                        <span className="text-xs text-gray-500">Sem fins lucrativos</span>
                      </button>
                    </div>
                  </div>
                )}

                {step === 'revenue' && (
                  <div className="space-y-8 animate-fade-in">
                    <h3 className="text-xl md:text-2xl font-bold text-white text-center">Faturamento Anual</h3>
                    <div className="space-y-3 max-w-md mx-auto w-full" role="group" aria-label="Faixas de faturamento">
                      <button disabled={loading} onClick={() => handleNext('result_success')} className="w-full p-4 bg-white/5 border border-white/10 hover:border-brand-accent hover:bg-white/10 text-left text-sm font-medium text-gray-300 rounded-lg flex justify-between items-center group">
                        Até R$ 360 mil (ME) <Check size={16} className="text-brand-accent opacity-0 group-hover:opacity-100" />
                      </button>
                      <button disabled={loading} onClick={() => handleNext('result_success')} className="w-full p-4 bg-white/5 border border-white/10 hover:border-brand-accent hover:border-white/10 text-left text-sm font-medium text-gray-300 rounded-lg flex justify-between items-center group">
                        Até R$ 4,8 Milhões (EPP) <Check size={16} className="text-brand-accent opacity-0 group-hover:opacity-100" />
                      </button>
                      <button disabled={loading} onClick={() => handleFail('Empresas acima de R$ 4,8M de faturamento não são elegíveis.')} className="w-full p-4 bg-white/5 border border-white/10 hover:border-red-500 hover:bg-red-500/10 text-left text-sm font-medium text-gray-400 rounded-lg flex justify-between items-center group">
                        Acima de R$ 4,8 Milhões <ArrowRight size={16} className="opacity-0 group-hover:opacity-100" />
                      </button>
                    </div>
                  </div>
                )}

                {step === 'result_success' && (
                  <div className="animate-fade-in max-w-md mx-auto w-full">
                    <div className="bg-brand-accent/5 border border-brand-accent/20 rounded-xl p-6 md:p-8 text-center" role="status">
                      <div className="w-16 h-16 bg-brand-accent text-brand-black rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                        <Check className="w-8 h-8" strokeWidth={4} />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-1 font-display">Pré-Aprovado</h3>
                      <p className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-6" aria-label="Viabilidade técnica confirmada">Viabilidade Técnica Confirmada</p>
                      <div className="border-t border-dashed border-white/20 pt-6 mb-8 space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Projeto Integral:</span>
                          <span className="text-white font-mono" aria-label="Doze mil e oitocentos reais">R$ 12.800,00</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Subsídio SEBRAE (70%):</span>
                          <span className="text-brand-accent font-bold font-mono" aria-label="Desconto de oito mil novecentos e sessenta reais">- R$ 8.960,00</span>
                        </div>
                        <div className="flex justify-between text-base border-t border-white/10 pt-3">
                          <span className="text-white font-bold">Seu Investimento:</span>
                          <span className="text-white font-bold font-mono" aria-label="Investimento final de três mil oitocentos e quarenta reais">R$ 3.840,00</span>
                        </div>
                      </div>
                      <Button onClick={() => window.open(`https://wa.me/5583998868882?text=Fiz%20a%20valida%C3%A7%C3%A3o%20e%20sou%20eleg%C3%ADvel.%20Gostaria%20de%20substituir%20o%20caos%20por%20estrat%C3%A9gia.`, '_blank')} className="w-full py-4" aria-label="Garantir vaga via WhatsApp">
                        Garantir Minha Vaga <ArrowRight size={16} />
                      </Button>
                    </div>
                    <button onClick={reset} className="mt-6 text-xs text-gray-600 underline w-full text-center" aria-label="Reiniciar teste de elegibilidade">Refazer validação</button>
                  </div>
                )}

                {step === 'result_fail' && (
                  <div className="animate-fade-in max-w-md mx-auto w-full text-center" role="alert">
                    <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-500/20">
                      <AlertTriangle size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">Empresa Não Elegível</h3>
                    <p className="text-gray-400 mb-8 bg-white/5 p-4 rounded-lg border border-white/10 text-sm">
                      {failReason}
                    </p>
                    <Button variant="secondary" onClick={() => window.open('https://wa.me/5583998868882?text=N%C3%A3o%20me%20enquadro%20no%20Sebraetec%2C%20mas%20preciso%20de%20processos.%20Como%20funciona%20a%20consultoria%20privada%3F', '_blank')} className="w-full py-4" aria-label="Consultar sobre consultoria privada">
                      Consultoria Privada <ArrowRight size={16} />
                    </Button>
                    <button onClick={reset} className="mt-6 text-xs text-gray-600 underline w-full text-center" aria-label="Voltar para o início">Voltar</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};