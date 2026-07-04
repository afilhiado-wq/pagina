import React from 'react';
import { 
  Store, 
  ShoppingBag, 
  Briefcase, 
  Cpu, 
  Megaphone, 
  Stethoscope, 
  Truck, 
  Building2, 
  Percent, 
  TrendingUp, 
  ArrowRight 
} from 'lucide-react';

export default function Sectors() {
  const BENEFICIARIES = [
    {
      title: 'Comércio varejista e atacadista',
      description: 'Grandes oportunidades em créditos de tributação monofásica e ICMS em substituição tributária de mercadorias.',
      icon: Store,
    },
    {
      title: 'E-commerce',
      description: 'Ressarcimento de taxas, crédito monofásico integrado e segurança em regimes interestaduais rústicos.',
      icon: ShoppingBag,
    },
    {
      title: 'Prestadores de serviços',
      description: 'Otimização com a correta partilha de CNAEs jurídicos e revisão administrativa na apuração de impostos mensais.',
      icon: Briefcase,
    },
    {
      title: 'Empresas de tecnologia',
      description: 'Aproveitamento de créditos de insumos tecnológicos, softwares e incentivos de inovação pautados em leis federais.',
      icon: Cpu,
    },
    {
      title: 'Agências de marketing',
      description: 'Adequação fiscal para faturamentos múltiplos em coproduções e intermediação de negócios digitais.',
      icon: Megaphone,
    },
    {
      title: 'Clínicas e consultórios',
      description: 'Equiparador hospitalar com potencial de redução drástica de IRPJ e CSLL no Lucro Presumido.',
      icon: Stethoscope,
    },
    {
      title: 'Transportadoras',
      description: 'Crédito de ICMS sobre combustíveis e revisão ampla de impostos em transportes de cargas estaduais ou interestaduais.',
      icon: Truck,
    },
    {
      title: 'Pequenas e médias empresas',
      description: 'Garantia de conformidade fiscal e auditoria rápida sobre recolhimentos em excesso dos últimos 60 meses.',
      icon: Building2,
    },
    {
      title: 'Empresas do Simples Nacional',
      description: 'Recuperação imediata em dinheiro sobre as alíquotas de PIS/COFINS de produtos monofásicos segregados incorretamente.',
      icon: Percent,
    },
    {
      title: 'Empresas do Lucro Presumido',
      description: 'Revisão integral de alíquotas preventivas em conformidade com as teses recomendadas pelo STF.',
      icon: TrendingUp,
    }
  ];

  const handleTalkToSpecialist = () => {
    const text = encodeURIComponent('Olá, Dr. Murilo Romanini! Minha empresa se enquadra nas categorias de maior benefício tributário e desejo solicitar um diagnóstico.');
    window.open(`https://wa.me/5543999124760?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="beneficios" className="py-24 bg-[#0B0B0B] border-b border-[#D4AF37]/30 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">Aproveitamento Amplo</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight mt-3">
            Empresas que <span className="font-serif italic font-normal text-[#D4AF37]">Mais se Beneficiam</span>
          </h2>
          <div className="w-16 h-[2px] bg-[#D4AF37]/40 mx-auto my-6"></div>
          <p className="text-[#D9D9D9] text-base sm:text-lg font-normal leading-relaxed max-w-2xl mx-auto">
            Determinadas matrizes contábeis e modelos de canais de venda pagam impostos duplicados ou inapropriados. Veja se o seu negócio está entre as principais oportunidades mapeadas.
          </p>
        </div>

        {/* 10 Beneficiary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {BENEFICIARIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="bg-[#121212] hover:bg-[#151515] border border-slate-800 hover:border-[#D4AF37]/50 p-5 rounded-2xl transition duration-300 flex flex-col justify-between group shadow-sm hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 bg-[#0F4C81]/20 text-[#D4AF37] rounded-xl flex items-center justify-center border border-[#0F4C81]/30">
                    <Icon className="w-5 h-5 shrink-0" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-sans font-bold text-sm sm:text-base text-white group-hover:text-[#D4AF37] transition duration-350 flex items-center gap-1.5 leading-snug">
                      <span className="text-[#D4AF37]">✓</span>
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#D9D9D9] leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call-to-action bar */}
        <div className="mt-16 bg-[#121212] border border-[#D4AF37]/35 p-6 sm:p-8 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-sans font-bold text-lg sm:text-xl text-white">Sua empresa se enquadra em algum destes requisitos?</h4>
            <p className="text-sm text-[#D9D9D9] font-normal max-w-xl">
              Nossa análise técnica faz o cruzamento eletrônico dos últimos de 5 anos de guias de impostos de forma sigilosa e segura.
            </p>
          </div>
          <button
            onClick={handleTalkToSpecialist}
            className="w-full sm:w-auto inline-flex items-center justify-center bg-[#0F4C81] hover:bg-[#1E3A8A] text-white font-extrabold uppercase tracking-widest transition-all duration-300 px-6 py-4 rounded-lg border border-[#0F4C81] hover:border-[#D4AF37] hover:shadow-[0_0_15px_rgba(212,175,55,0.35)] cursor-pointer text-xs"
          >
            <span>Falar com especialista</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>

      </div>
    </section>
  );
}
