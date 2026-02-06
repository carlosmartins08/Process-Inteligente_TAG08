import React from 'react';
import { Button } from './Button';
import { BrandLogo } from './BrandLogo';
import { ArrowUpRight, MapPin, Mail, Instagram, Linkedin, Globe, Facebook, Youtube, Twitter, Phone, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black text-white border-t border-white/10 relative overflow-hidden" id="contato">
      
      {/* Background Texture for depth */}
      <div className="absolute inset-0 bg-[size:40px_40px] bg-grid-pattern opacity-[0.03] pointer-events-none"></div>

      {/* Top CTA Section - Refined */}
      <div className="py-24 px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 text-brand-accent bg-brand-accent/5 border border-brand-accent/20 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold mb-4">
             <ShieldCheck size={12} /> Consultoria de Elite
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold leading-[0.95] tracking-tight">
            Sua empresa pronta para o <br/>
            <span className="text-gray-500">próximo nível de maturidade.</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            A TAG08 une estratégia de negócios, engenharia de processos e tecnologia para transformar o caos operacional em máquinas de crescimento autogerenciáveis.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8">
            <Button className="px-8 py-4 text-sm" onClick={() => window.open('https://wa.me/5583998868882', '_blank')}>
              AGENDAR DIAGNÓSTICO
              <ArrowUpRight className="ml-2 w-4 h-4" />
            </Button>
            <Button variant="outline" className="px-8 py-4 text-sm" onClick={() => window.open('https://tag08.com.br/contato', '_blank')}>
              FALAR COM A DIREÇÃO
            </Button>
          </div>
        </div>
      </div>
      
      {/* Main Footer Content */}
      <div className="border-t border-white/5 bg-[#050505] py-20 px-4 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 text-sm">
          
          {/* Column 1: Brand Info (Span 4) */}
          <div className="lg:col-span-4 space-y-8 pr-8">
             <BrandLogo className="text-3xl text-white" color="white" />
             <p className="text-gray-400 leading-relaxed text-sm">
               Consultoria especializada em alavancagem de negócios. Substituímos o "achismo" por dados e o caos por processos validados.
             </p>
             
             <div className="space-y-4 pt-2">
               <div className="flex items-start gap-4 group">
                  <div className="bg-white/5 p-2 rounded-lg group-hover:bg-brand-accent group-hover:text-brand-black transition-colors">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Escritório</span>
                    <address className="not-italic text-gray-300 leading-relaxed">
                      R. Cassimiro de Abreu, Nº60<br/>
                      Sala 05 - Brisamar<br/>
                      João Pessoa - PB, 58033-330
                    </address>
                  </div>
               </div>

               <div className="flex items-center gap-4 group">
                  <div className="bg-white/5 p-2 rounded-lg group-hover:bg-brand-accent group-hover:text-brand-black transition-colors">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Email</span>
                    <a href="mailto:contato@tag08.com.br" className="text-white hover:text-brand-accent transition-colors">contato@tag08.com.br</a>
                  </div>
               </div>

               <div className="flex items-center gap-4 group">
                  <div className="bg-white/5 p-2 rounded-lg group-hover:bg-brand-accent group-hover:text-brand-black transition-colors">
                     <Phone size={18} />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Telefone / WhatsApp</span>
                    <a href="tel:+5583998868882" className="text-white hover:text-brand-accent transition-colors">+55 83 9.9886‑8882</a>
                  </div>
               </div>
             </div>
          </div>

          {/* Column 2: Ecosystem (Span 3) */}
          <div className="lg:col-span-3 space-y-6 lg:pl-8">
             <h4 className="text-white font-bold font-display text-lg">Ecossistema TAG08</h4>
             <ul className="space-y-4 text-gray-400">
               <li>
                 <a href="https://tag08.com.br/" className="hover:text-brand-accent transition-colors flex items-center gap-2 group">
                   <span className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-brand-accent transition-colors"></span>
                   Desenvolvimento e Estratégia Digital
                 </a>
               </li>
               <li>
                 <a href="https://processos.tag08.com.br/" className="text-white font-bold cursor-default flex items-center gap-2">
                   <span className="w-1.5 h-1.5 bg-brand-accent rounded-full"></span>
                   Process Intelligence
                 </a>
               </li>
               <li>
                 <a href="https://tag08.com.br/growth" className="hover:text-brand-accent transition-colors flex items-center gap-2 group">
                   <span className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-brand-accent transition-colors"></span>
                   Growth & Marketing
                 </a>
               </li>
               <li>
                 <a href="https://tag08.com.br/tech" className="hover:text-brand-accent transition-colors flex items-center gap-2 group">
                   <span className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-brand-accent transition-colors"></span>
                   Software House
                 </a>
               </li>
             </ul>
          </div>

          {/* Column 3: Legal & Support (Span 2) */}
          <div className="lg:col-span-2 space-y-6">
             <h4 className="text-white font-bold font-display text-lg">Institucional</h4>
             <ul className="space-y-4 text-gray-400">
               <li><a href="https://tag08.com.br/sobre" className="hover:text-brand-accent transition-colors">Sobre a TAG08</a></li>
               <li><a href="https://tag08.com.br/carreiras" className="hover:text-brand-accent transition-colors">Carreiras</a></li>
               <li><a href="https://tag08.com.br/privacidade" className="hover:text-brand-accent transition-colors">Privacidade</a></li>
               <li><a href="https://tag08.com.br/termos" className="hover:text-brand-accent transition-colors">Termos de Uso</a></li>
             </ul>
          </div>

          {/* Column 4: Social (Span 3) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-white font-bold font-display text-lg">Redes Sociais</h4>
            <div className="flex gap-3 flex-wrap">
              <a href="https://instagram.com/tag08.com.br" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-brand-accent hover:text-brand-black p-3 rounded-lg transition-all group border border-white/10 hover:border-brand-accent" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://linkedin.com/company/tag08-com-br/" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-brand-accent hover:text-brand-black p-3 rounded-lg transition-all group border border-white/10 hover:border-brand-accent" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://www.facebook.com/tag08.com.br" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-brand-accent hover:text-brand-black p-3 rounded-lg transition-all group border border-white/10 hover:border-brand-accent" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://www.youtube.com/@tag08portfolio66" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-brand-accent hover:text-brand-black p-3 rounded-lg transition-all group border border-white/10 hover:border-brand-accent" aria-label="YouTube">
                <Youtube size={20} />
              </a>
              <a href="https://twitter.com/TAG08_com_br" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-brand-accent hover:text-brand-black p-3 rounded-lg transition-all group border border-white/10 hover:border-brand-accent" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed border-l-2 border-brand-accent pl-3 mt-4">
              Acompanhe os bastidores das consultorias e insights diários de gestão.
            </p>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black py-8 px-4 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-gray-600 font-mono uppercase tracking-widest">
           <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-center md:text-left">
             <span>© {new Date().getFullYear()} TAG08 Estratégia Digital.</span>
             <span className="hidden md:inline text-gray-800">|</span>
             <span>Todos os direitos reservados.</span>
           </div>
           
           <div className="flex flex-col md:flex-row items-center gap-4">
             <div className="flex items-center gap-2">
                <span>CNPJ: 00.000.000/0001-00</span>
             </div>
             <div className="w-1 h-1 bg-brand-accent rounded-full hidden md:block"></div>
             <span>João Pessoa • Brasil</span>
           </div>
        </div>
      </div>
    </footer>
  );
};