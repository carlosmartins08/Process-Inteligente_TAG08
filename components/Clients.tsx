import React from 'react';

// Single Source of Truth: Dados definidos apenas uma vez
const uniqueClients = [
  "ALPHA CONSTRUÇÕES", 
  "VET & CO", 
  "DRA. JULIANA PAES", 
  "INSTITUTO SER", 
  "E-COMMERCE BRASIL", 
  "TECH START", 
  "GRUPO LION", 
  "URBAN ARQUITETURA"
];

export const Clients: React.FC = () => {
  return (
    <section className="py-6 bg-brand-accent border-y border-brand-black overflow-hidden relative z-10" aria-label="Nossos Clientes">
      {/* Título invisível para leitores de tela manterem a hierarquia */}
      <h2 className="sr-only">Empresas que confiam na TAG08</h2>
      
      <div className="flex w-full">
        {/* Container 1: Lista Original */}
        <ul className="flex animate-scroll whitespace-nowrap list-none p-0 m-0">
          {uniqueClients.map((client, index) => (
            <li key={`list-1-${index}`} className="mx-6 flex items-center group cursor-default">
              <span className="text-brand-black/40 font-mono text-xs mr-2 group-hover:text-brand-black transition-colors">BR:</span>
              <span className="text-brand-black font-display font-bold text-lg md:text-xl tracking-tight opacity-90 group-hover:opacity-100 transition-opacity">
                {client}
              </span>
              <span className="ml-6 text-brand-black/20 text-lg font-light" aria-hidden="true">/</span>
            </li>
          ))}
        </ul>
        
        {/* Container 2: Cópia Visual para o efeito de Loop Infinito (aria-hidden para acessibilidade) */}
        <ul className="flex animate-scroll whitespace-nowrap list-none p-0 m-0" aria-hidden="true">
          {uniqueClients.map((client, index) => (
            <li key={`list-2-${index}`} className="mx-6 flex items-center group cursor-default">
              <span className="text-brand-black/40 font-mono text-xs mr-2 group-hover:text-brand-black transition-colors">BR:</span>
              <span className="text-brand-black font-display font-bold text-lg md:text-xl tracking-tight opacity-90 group-hover:opacity-100 transition-opacity">
                {client}
              </span>
              <span className="ml-6 text-brand-black/20 text-lg font-light">/</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};