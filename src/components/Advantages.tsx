import React from 'react';
import { ShieldCheck, Award, HelpCircle, Users, Globe2, Sparkles } from 'lucide-react';
import { TRUST_ADVANTAGES, FAQS } from '../data';

const iconMapList = [Award, Globe2, ShieldCheck, Sparkles, Users];

export default function Advantages() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    if (openFaq === idx) {
      setOpenFaq(null);
    } else {
      setOpenFaq(idx);
    }
  };

  return (
    <section id="por-que-escolher" className="py-24 bg-[#0B0B0B] border-b border-[#D4AF37]/30 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Key Advantages Column - Left */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">Diferenciais Competitivos</span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight mt-3 text-left">
                Por que escolher a Advocacia do <span className="font-serif italic font-normal text-[#D4AF37]">Dr. Murilo Romanini?</span>
              </h2>
              <div className="w-16 h-[2px] bg-[#D4AF37]/40 my-6"></div>
            </div>

            {/* Advantages Cards Grid */}
            <div className="space-y-4">
              {TRUST_ADVANTAGES.map((adv, idx) => {
                const AdvIcon = iconMapList[idx] || ShieldCheck;
                return (
                  <div 
                    key={idx}
                    className="bg-[#121212] border border-slate-800 hover:border-[#D4AF37]/50 p-5 rounded-xl shadow-md transition duration-200 flex items-start space-x-4"
                  >
                    <div className="bg-[#0F4C81]/20 border border-[#0F4C81]/30 p-2.5 rounded-lg text-[#D4AF37] shrink-0">
                      <AdvIcon className="w-5 h-5 shrink-0" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-base sm:text-lg text-white">
                        {adv.title}
                      </h4>
                      <p className="text-sm text-[#D9D9D9] mt-1.5 font-normal leading-relaxed">
                        {adv.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* FAQs column - Right side */}
          <div className="lg:col-span-5 bg-[#121212] border border-[#D4AF37]/25 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs text-[#D4AF37] uppercase tracking-wider font-bold">Tire suas Dúvidas</span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">
                Perguntas Frequentes (FAQ)
              </h3>
            </div>

            <div className="space-y-3.5">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="border-b border-slate-800 pb-3">
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full text-left font-sans font-bold text-sm sm:text-base text-[#D9D9D9] hover:text-[#D4AF37] flex items-start justify-between cursor-pointer py-1.5 focus:outline-none"
                    >
                      <span>{faq.question}</span>
                      <span className="text-[#D4AF37] shrink-0 text-lg font-bold ml-3 leading-none select-none">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    
                    {isOpen && (
                      <div className="mt-2 text-sm text-[#D9D9D9] font-normal leading-relaxed pl-1 transition-all duration-300">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="bg-[#151515] border border-slate-800 rounded-xl p-4 text-xs sm:text-sm text-[#D9D9D9] font-normal leading-relaxed">
              Não encontrou sua dúvida? Clique no botão do WhatsApp logo abaixo para falar conosco e agendar sua conferência técnica.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
