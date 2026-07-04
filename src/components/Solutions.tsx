import React from 'react';
import { Coins, ClipboardCheck, Compass, Briefcase, ArrowRight, Shield } from 'lucide-react';
import taxAuditBg from '../assets/images/tax_audit_bg_1783125771824.jpg';
import taxPlanningBg from '../assets/images/tax_planning_bg_1783125783159.jpg';
import taxConsultingBg from '../assets/images/tax_consulting_bg_1783125794120.jpg';

export default function Solutions() {
  const WHATSAPP_NUMBER = '5543999124760';

  const handleTalkToSpecialist = (title: string) => {
    const text = encodeURIComponent(`Olá, Dr. Murilo Romanini! Gostaria de falar com um especialista sobre o serviço de "${title}" para minha empresa.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const SOLUTIONS_LIST = [
    {
      title: 'Recuperação de Créditos Tributários',
      description: 'Identificação de valores pagos indevidamente e oportunidades de recuperação de tributos dentro da legislação vigente.',
      icon: Coins,
      badge: 'Atuação Preventiva',
      bgImage: "https://i.ibb.co/gZKRRTQN/Chat-GPT-Image-Jul-3-2026-09-23-06-PM.png"
    },
    {
      title: 'Revisão Tributária Empresarial',
      description: 'Análise completa da carga tributária da empresa para identificar pagamentos excessivos, inconsistências fiscais e oportunidades de economia.',
      icon: ClipboardCheck,
      badge: 'Auditoria Integral',
      bgImage: taxAuditBg
    },
    {
      title: 'Planejamento Tributário',
      description: 'Estratégias legais para otimizar a tributação da empresa, reduzir custos e aumentar a eficiência financeira do negócio.',
      icon: Compass,
      badge: 'Eficiência de Caixa',
      bgImage: taxPlanningBg
    },
    {
      title: 'Consultoria Tributária para Empresas',
      description: 'Acompanhamento jurídica especializado para empresários que desejam tomar decisões com mais segurança e previsibilidade fiscal.',
      icon: Briefcase,
      badge: 'Segurança Jurídica',
      bgImage: taxConsultingBg
    }
  ];

  return (
    <section id="solucoes" className="py-24 bg-[#0B0B0B] border-b border-[#D4AF37]/30 px-4 sm:px-6 lg:px-8 relative">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#0F4C81]/[0.05] rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">Portfólio de Serviços</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-3 leading-tight tracking-tight">
            Soluções Tributárias para <span className="font-serif italic font-normal text-[#D4AF37]">Sua Empresa</span>
          </h2>
          <div className="w-16 h-[2px] bg-[#D4AF37]/40 mx-auto my-6"></div>
          <p className="text-[#D9D9D9] text-base sm:text-lg font-normal leading-relaxed max-w-2xl mx-auto">
            O escritório Dr. Murilo Romanini Leite atua na proteção patrimonial e na redução de riscos tributários para empresas de todo o Brasil.
          </p>
        </div>

        {/* Alerta de Perda Financeira / Desperdício Tributário */}
        <div className="max-w-4xl mx-auto mb-16 bg-[#121212] border border-red-500/20 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 sm:gap-8 shadow-[0_15px_30px_rgba(239,68,68,0.03)] backdrop-blur-sm relative overflow-hidden">
          {/* Subtle red indicator line on the left side of the card */}
          <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-gradient-to-b from-red-500/60 to-transparent"></div>
          
          {/* Elegant Custom SVG Illustration representing loss/waste */}
          <div className="shrink-0 bg-[#0B0B0B] p-4 rounded-2xl border border-slate-800/80 shadow-inner flex items-center justify-center">
            <svg width="90" height="90" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
              <defs>
                <radialGradient id="redGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#EF4444" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#AA841A" />
                </linearGradient>
              </defs>
              
              {/* Subtle red loss glow */}
              <circle cx="70" cy="65" r="28" fill="url(#redGlow)" />
              
              {/* Background circular dotted tracks for elegant technical look */}
              <circle cx="50" cy="50" r="45" stroke="#D4AF37" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="3 3" />
              
              {/* Stylized Document/Banknote representing tax/financial assets */}
              <rect x="20" y="24" width="48" height="32" rx="4" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.5" />
              <line x1="26" y1="32" x2="40" y2="32" stroke="#FFFFFF" strokeOpacity="0.15" strokeWidth="1.5" />
              <line x1="26" y1="38" x2="36" y2="38" stroke="#FFFFFF" strokeOpacity="0.15" strokeWidth="1.5" />
              
              {/* R$ Symbol (Brazilian Real) inside the banknote */}
              <text x="44" y="45" fill="url(#goldGrad)" fontFamily="serif" fontSize="11" fontWeight="bold" letterSpacing="-0.5">R$</text>
              
              {/* Elegant red arrow pointing downwards (discrete, sleek) */}
              <path d="M68 35 L68 70" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M61 63 L68 70 L75 63" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              
              {/* Decreasing/Fading coins slipping away from the note */}
              {/* Coin 1 */}
              <circle cx="35" cy="62" r="5" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.75" fill="#121212" />
              <line x1="33" y1="62" x2="37" y2="62" stroke="#D4AF37" strokeOpacity="0.75" strokeWidth="1" />
              
              {/* Coin 2 */}
              <circle cx="46" cy="72" r="4" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.45" fill="#121212" />
              
              {/* Coin 3 */}
              <circle cx="55" cy="80" r="2.8" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.2" fill="#121212" />
            </svg>
          </div>

          <div className="space-y-3 text-center md:text-left flex-1">
            <div className="inline-flex items-center space-x-2 bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-lg text-red-400 text-xs font-semibold tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
              <span>Evite o Desperdício Silencioso</span>
            </div>
            
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white leading-snug">
              Sua empresa pode estar <span className="text-red-400">perdendo caixa</span> com impostos indevidos
            </h3>
            
            <p className="text-sm sm:text-base text-[#D9D9D9] font-normal leading-relaxed">
              Muitos negócios no Brasil pagam tributos de forma duplicada ou monofásica devido a parametrizações fiscais desatualizadas. Esse vazamento contínuo de recursos reduz suas margens de lucro e drena a liquidez financeira que poderia ser reinvestida. Nossa auditoria estanca esse prejuízo de forma imediata e 100% administrativa.
            </p>
          </div>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {SOLUTIONS_LIST.map((sol, idx) => {
            const Icon = sol.icon;
            return (
              <div 
                key={idx}
                className="bg-[#121212] hover:bg-[#151515] border border-slate-800 hover:border-[#D4AF37]/50 p-6 sm:p-8 rounded-2xl transition duration-300 group flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_40px_rgba(15,76,129,0.15)] relative overflow-hidden"
                style={{
                  backgroundImage: `linear-gradient(to bottom, rgba(11, 11, 11, 0.88), rgba(18, 18, 18, 0.96)), url('${sol.bgImage}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="space-y-6">
                  {/* Icon & Badge Row */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-[#0F4C81]/20 text-[#D4AF37] rounded-xl flex items-center justify-center border border-[#0F4C81]/40 transition-all duration-300 group-hover:bg-[#0F4C81] group-hover:text-white font-bold">
                      <Icon className="w-5 h-5 shrink-0" />
                    </div>
                    <span className="text-xs font-mono font-semibold tracking-wider text-[#D4AF37] uppercase transition duration-300">
                      {sol.badge}
                    </span>
                  </div>

                  {/* Text Details */}
                  <div className="space-y-3">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white group-hover:text-[#D4AF37] transition duration-300">
                      {sol.title}
                    </h3>
                    <p className="text-base text-[#D9D9D9] leading-relaxed font-normal">
                      {sol.description}
                    </p>
                  </div>
                </div>

                {/* Footer link trigger */}
                <div className="mt-8 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row gap-4 items-center justify-between text-xs font-semibold tracking-wider text-slate-500 uppercase transition-all">
                  <span className="text-[10px]">Conformidade com a OAB</span>
                  <button 
                    onClick={() => handleTalkToSpecialist(sol.title)}
                    className="inline-flex items-center space-x-2 bg-[#0F4C81] hover:bg-[#1E3A8A] text-white py-2.5 px-5 rounded-lg text-xs font-bold uppercase tracking-wider border border-[#0F4C81] hover:border-[#D4AF37] transition-all duration-300 shadow-md cursor-pointer"
                  >
                    <span>Falar com especialista</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Regulatory footer badge */}
        <div className="mt-16 flex items-center justify-center space-x-3 text-xs text-[#D9D9D9] bg-[#121212]/50 border border-slate-800/60 p-4 rounded-xl max-w-4xl mx-auto">
          <Shield className="w-5 h-5 text-[#D4AF37] shrink-0" />
          <span className="leading-relaxed">Atuação consultiva pautada sob absoluta segurança jurídica fiscal e as diretrizes do Conselho Nacional de Justiça.</span>
        </div>

      </div>
    </section>
  );
}
