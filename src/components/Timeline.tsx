import React from 'react';
import { ClipboardList, Search, Video, Coins, ArrowRight } from 'lucide-react';
import { STEPS } from '../data';

const iconList = [ClipboardList, Search, Video, Coins];

export default function Timeline() {
  const handleTalkToSpecialist = () => {
    const text = encodeURIComponent('Olá, Dr. Murilo Romanini! Entendi a metodologia e gostaria de iniciar a análise de recuperação de créditos agora.');
    window.open(`https://wa.me/5543999124760?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="como-funciona" className="py-24 bg-[#0B0B0B] border-b border-[#D4AF37]/30 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">Caminho Descomplicado</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-3 leading-tight tracking-tight">
            Como funciona a <span className="font-serif italic font-normal text-[#D4AF37]">Recuperação de Créditos?</span>
          </h2>
          <div className="w-16 h-[2px] bg-[#D4AF37]/40 mx-auto my-6"></div>
          <p className="text-[#D9D9D9] text-base sm:text-lg font-normal leading-relaxed max-w-2xl mx-auto">
            Metodologia ágil e estritamente em conformidade com as diretrizes vigentes da Receita Federal. Cuidamos de toda a varredura técnica de forma segura.
          </p>
        </div>

        {/* Steps Linear / Responsive Timeline */}
        <div className="relative mt-12">
          {/* Connecting line (Desktop only) */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent -translate-y-1/2 pointer-events-none z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {STEPS.map((step, idx) => {
              const StepIcon = iconList[idx] || ClipboardList;
              
              return (
                <div 
                  key={step.number}
                  className="bg-[#121212] hover:bg-[#151515] border border-slate-800 hover:border-[#D4AF37]/50 p-6 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-300 group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Number and Icon Header */}
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-[#0F4C81]/20 border border-[#0F4C81]/30 text-[#D4AF37] group-hover:bg-[#0F4C81] group-hover:text-white flex items-center justify-center transition duration-300">
                        <StepIcon className="w-5 h-5 shrink-0" />
                      </div>
                      <span className="text-4xl font-serif font-extrabold text-slate-800 group-hover:text-[#D4AF37]/15 transition duration-300 select-none">
                        0{step.number}
                      </span>
                    </div>

                    {/* Step Title & Text */}
                    <div className="space-y-2">
                      <h3 className="font-serif font-bold text-lg sm:text-xl text-white">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#D9D9D9] leading-relaxed font-normal transition duration-300">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Operational tag indicators inside cards */}
                  <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-bold tracking-wider text-[#D4AF37] uppercase transition">
                    <span>
                      {idx === 0 && "Envio Eletrônico"}
                      {idx === 1 && "Auditoria de XMLs"}
                      {idx === 2 && "Apresentação Online"}
                      {idx === 3 && "Retorno em Dinheiro"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transform translate-x-1 transition text-[#D4AF37]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Suggestion box beneath */}
        <div className="mt-16 text-center">
          <button
            onClick={handleTalkToSpecialist}
            className="inline-flex items-center justify-center bg-[#0F4C81] hover:bg-[#1E3A8A] text-white font-extrabold uppercase tracking-widest transition-all duration-300 px-8 py-4 rounded-lg border border-[#0F4C81] hover:border-[#D4AF37] hover:shadow-[0_0_15px_rgba(212,175,55,0.35)] cursor-pointer text-xs"
          >
            <span>Iniciar Análise Grátis Agora</span>
            <ArrowRight className="w-4 h-4 ml-2.5 text-white" />
          </button>
        </div>

      </div>
    </section>
  );
}
