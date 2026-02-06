import React, { useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, CheckCircle2, MapPin, Quote, TrendingUp, Users, Activity } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: "Luiza Maria Oliveira",
    role: "Proprietária • Clínica de Estética",
    initials: "LO",
    stars: 5,
    date: "há 2 meses",
    text: "A TAG08 me ajudou a olhar para o meu negócio como um todo. Substituíram minha ansiedade por clareza estratégica. O atendimento foi impecável e os processos rodaram na primeira semana.",
    tags: ["Gestão", "Clareza"]
  },
  {
    id: 2,
    name: "Ricardo Mendes",
    role: "CEO • Mendes Construtora",
    initials: "RM",
    stars: 5,
    date: "há 3 semanas",
    text: "Implantamos o Playbook Comercial e em 30 dias a equipe já estava rodando sozinha. O subsídio do SEBRAE fez valer muito a pena financeiramente. Recomendo para quem quer crescer sério.",
    tags: ["Comercial", "ROI Alto"]
  },
  {
    id: 3,
    name: "Fernanda Costa",
    role: "Sócia • Escritório de Advocacia",
    initials: "FC",
    stars: 5,
    date: "há 1 mês",
    text: "Eu achava que processo era burocracia, mas a TAG08 mostrou que é liberdade. Hoje consigo tirar férias e o escritório continua faturando sem eu estar presente o tempo todo.",
    tags: ["Autogestão", "Liberdade"]
  },
  {
    id: 4,
    name: "Carlos Eduardo Rocha",
    role: "Diretor • Tech Solutions",
    initials: "CE",
    stars: 5,
    date: "há 4 meses",
    text: "Profissionais de altíssimo nível. A visão de tecnologia integrada com gestão mudou nosso patamar. O projeto se pagou em menos de 3 meses de operação ajustada.",
    tags: ["Tech", "Eficiência"]
  },
  {
    id: 5,
    name: "Mariana Siqueira",
    role: "Founder • E-commerce de Moda",
    initials: "MS",
    stars: 5,
    date: "há 1 semana",
    text: "Excelente experiência. Eles não entregam só um PDF, eles ajudam a implementar. A cultura da minha empresa mudou da água para o vinho com os novos rituais de gestão.",
    tags: ["Cultura", "Implementação"]
  }
];

export const Testimonials: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -current.offsetWidth / 1.2 : current.offsetWidth / 1.2;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="depoimentos" className="py-32 px-4 bg-[#F5F5F7] border-t border-black/5 relative overflow-hidden text-brand-black" aria-label="Depoimentos de Clientes">

      {/* Background Decor - Industrial Grid Inverted */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      {/* Subtle Glow - Gray/Lime mix */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-accent/10 rounded-full blur-[120px] pointer-events-none mix-blend-multiply"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-brand-black border border-brand-black/10 bg-white px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold mb-6 shadow-sm">
              <TrendingUp size={12} className="text-brand-black" /> Resultados Comprovados
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-brand-black leading-none">
              Quem aplica o método, <br />
              <span className="text-gray-500">valida o resultado.</span>
            </h2>
          </div>

          {/* Metrics Panel - High Tech Style (Light Mode) */}
          <div className="flex gap-6 md:gap-8 border-l border-black/10 pl-8">
            <div>
              <span className="block text-3xl font-bold text-brand-black font-display">5,0</span>
              <div className="flex gap-0.5 my-1">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={10} className="fill-brand-black text-brand-black" />)}
              </div>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Google Rating</span>
            </div>
            <div>
              <span className="block text-3xl font-bold text-brand-black font-display">98<span className="text-sm align-top text-gray-400">%</span></span>
              <div className="h-2.5 w-full flex items-center">
                <Activity size={14} className="text-gray-400" />
              </div>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">NPS Score</span>
            </div>
            <div className="hidden sm:block">
              <span className="block text-3xl font-bold text-brand-black font-display">120+</span>
              <div className="h-2.5 w-full flex items-center">
                <Users size={14} className="text-gray-400" />
              </div>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Projetos</span>
            </div>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative group/carousel">

          {/* Custom Navigation Buttons (Dark on Light) */}
          <div className="absolute -top-16 right-0 flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 bg-white border border-black/10 hover:border-black hover:bg-black hover:text-brand-accent text-brand-black rounded-full flex items-center justify-center transition-all duration-300 active:scale-95 shadow-sm"
              aria-label="Anterior"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 bg-white border border-black/10 hover:border-black hover:bg-black hover:text-brand-accent text-brand-black rounded-full flex items-center justify-center transition-all duration-300 active:scale-95 shadow-sm"
              aria-label="Próximo"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Scrollable Track */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-12 pt-4 px-1 snap-x snap-mandatory hide-scrollbar scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {reviews.map((review) => (
              <figure
                key={review.id}
                className="min-w-[320px] md:min-w-[450px] snap-center bg-white p-8 rounded-xl border border-black/5 hover:border-brand-black/20 hover:shadow-xl hover:shadow-black/5 transition-all duration-500 flex flex-col relative group overflow-hidden"
              >
                {/* Decorative Quote Icon */}
                <Quote className="absolute top-6 right-6 text-black/5 w-16 h-16 transform rotate-180 group-hover:text-black/10 transition-colors duration-500" />

                {/* Header: User Info */}
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-brand-black font-display font-bold text-lg group-hover:bg-brand-accent transition-colors duration-300">
                    {review.initials}
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-black text-base font-display tracking-wide">{review.name}</h4>
                    <span className="text-xs text-gray-500 block uppercase tracking-wider font-mono mt-0.5">{review.role}</span>
                  </div>
                </div>

                {/* Rating Bar */}
                <div className="flex items-center gap-2 mb-6 bg-gray-50 w-fit px-3 py-1.5 rounded-full border border-gray-100">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} className="fill-brand-black text-brand-black" aria-hidden="true" />)}
                  </div>
                  <div className="w-px h-3 bg-black/10 mx-1"></div>
                  <span className="text-[10px] text-gray-500 font-mono">{review.date}</span>
                </div>

                {/* Text */}
                <blockquote className="text-gray-600 text-sm md:text-base leading-relaxed flex-1 font-light border-l-2 border-brand-accent pl-4 mb-6 relative z-10">
                  "{review.text}"
                </blockquote>

                {/* Tags / Badges */}
                <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between gap-2">
                  <div className="flex gap-2">
                    {review.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold uppercase tracking-wider bg-gray-100 text-gray-600 px-2 py-1 rounded border border-gray-200">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 text-[10px] text-brand-black font-bold uppercase tracking-widest opacity-60">
                    <CheckCircle2 size={12} /> Verificado
                  </div>
                </div>
              </figure>
            ))}
          </div>
        </div>

        {/* Footer Link */}
        <div className="mt-8 flex justify-center">
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest border-b border-transparent group-hover:border-brand-black pb-1 group-hover:text-brand-black transition-all">
              <MapPin size={14} />
              Ver todas as avaliações no Google
            </div>
          </a>
        </div>

      </div>
    </section>
  );
};