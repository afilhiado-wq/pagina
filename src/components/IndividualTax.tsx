import React from 'react';
import { Home, FileText, Landmark, ShieldCheck, ArrowRight, HelpCircle } from 'lucide-react';

export default function IndividualTax() {
  const WHATSAPP_NUMBER = '5543999124760';

  const handleConsultancyClick = (taxName: string) => {
    const text = encodeURIComponent(`Olá, Dr. Murilo Romanini! Gostaria de uma análise profissional para pessoa física sobre a cobrança ou revisão de ${taxName}.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleGeneralPFClick = () => {
    const text = encodeURIComponent(`Olá, Dr. Murilo Romanini! Gostaria de solicitar um diagnóstico de tributos municipais para pessoa física (IPTU, ITBI ou ISSQN).`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const TAX_INFO = [
    {
      name: 'IPTU',
      fullName: 'Imposto Predial e Territorial Urbano',
      icon: Home,
      problem: 'Cobranças indevidas causadas por base de cálculo inflacionada ou avaliação desatualizada do valor venal do imóvel municipal.',
      explanation: 'É recorrente que os municípios utilizem plantas genéricas de valores superestimadas ou desatualizadas, o que causa um aumento desproporcional do imposto. Uma análise técnica detalhada da metragem, localização e características construtivas pode fundamentar uma contestação administrativa ou judicial para reduzir o IPTU anual.',
      tag: 'Revisão Venal de Imóveis'
    },
    {
      name: 'ISSQN',
      fullName: 'Imposto Sobre Serviços de Qualquer Natureza',
      icon: FileText,
      problem: 'Forte incidência de autuações e dúvidas fiscais em serviços prestados por profissionais liberais ou autônomos.',
      explanation: 'Sendo um dos tributos municipais mais questionados, o ISSQN gera constantes divergências quanto à alíquota aplicável, local da prestação de serviço ou enquadramento em regimes especiais (como sociedades de profissionais). Erros na aplicação deste tributo levam a autuações fiscais pesadas, que podem ser canceladas ou revisadas documentalmente.',
      tag: 'Defesa e Regularidade Fiscal'
    },
    {
      name: 'ITBI',
      fullName: 'Imposto de Transmissão de Bens Imóveis',
      icon: Landmark,
      problem: 'Divergências arbitrárias na base de cálculo aplicada pela Prefeitura em relação ao valor real de mercado da transação.',
      explanation: 'O ITBI deve incidir sobre o valor real do negócio fechado ou o valor venal do IPTU, prevalecendo o que for compatível com a transação. Contudo, muitas Prefeituras fixam um "valor de referência" fictício e arbitrário para cobrar mais imposto. Identificamos e recuperamos judicialmente a diferença paga em excesso.',
      tag: 'Recuperação de Diferença de ITBI'
    }
  ];

  return (
    <section id="pessoa-fisica" className="py-24 bg-[#0B0B0B] text-white border-b border-[#D4AF37]/30 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none opacity-65 sm:opacity-75"
        style={{ backgroundImage: "url('https://i.ibb.co/B5KTvr0x/hero-tributario-custom.png')" }}
      />
      {/* Dark overlay (preto com opacidade 75% para altíssima legibilidade e destaque visual) */}
      <div className="absolute inset-0 bg-[#0B0B0B]/75 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">Defesa do Cidadão e Contribuinte</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-3 leading-tight tracking-tight">
            Direito Tributário para <span className="font-serif italic font-normal text-[#D4AF37]">Pessoas Físicas</span>
          </h2>
          <div className="w-16 h-[2px] bg-[#D4AF37]/40 mx-auto my-6"></div>
          <p className="text-[#D9D9D9] text-base sm:text-lg font-normal leading-relaxed max-w-2xl mx-auto">
            Além do atendimento corporativo (PJ), oferecemos suporte jurídico especializado a proprietários de imóveis e profissionais autônomos contra cobranças indevidas ou abusivas de tributos municipais.
          </p>
        </div>

        {/* Highlighted Warning Banner */}
        <div className="max-w-4xl mx-auto mb-16 bg-[#121212] border border-[#D4AF37]/25 p-6 sm:p-8 rounded-2xl flex flex-col sm:flex-row items-start gap-4 shadow-xl backdrop-blur-sm">
          <div className="bg-[#0F4C81] text-white p-3 rounded-xl shrink-0 border border-[#D4AF37]/30 shadow-md">
            <HelpCircle className="w-5 h-5 shrink-0" />
          </div>
          <div>
            <h4 className="font-sans font-bold text-white text-base sm:text-lg leading-snug">Você pode estar pagando impostos excessivos sem perceber</h4>
            <p className="text-sm sm:text-base text-[#D9D9D9] mt-2 font-normal leading-relaxed">
              Muitos contribuintes não tomam conhecimento de que os critérios de cálculo aplicados pelos municípios (especialmente nas transações imobiliárias e propriedades urbanas) ferem decisões pacíficas do STJ e do STF. Através de auditorias jurídicas e documentais de guias e carnês, é possível reaver valores retroativos de até 5 anos ou anular cobranças indevidas.
            </p>
          </div>
        </div>

        {/* Taxes Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {TAX_INFO.map((tax, idx) => {
            const IconComponent = tax.icon;
            return (
              <div 
                key={idx}
                className="bg-[#121212] border border-slate-800 hover:bg-[#151515] hover:border-[#D4AF37]/50 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-xl group backdrop-blur-[2px]"
              >
                <div className="space-y-6">
                  {/* Badge & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 bg-[#0F4C81]/25 text-[#D4AF37] rounded-xl flex items-center justify-center border border-[#0F4C81]/30 transition-all group-hover:bg-[#0F4C81] group-hover:text-white group-hover:border-[#D4AF37]/50">
                      <IconComponent className="w-5 h-5 shrink-0" />
                    </div>
                    <span className="text-[11px] font-mono tracking-widest text-[#D4AF37] uppercase font-bold transition duration-200">
                      {tax.tag}
                    </span>
                  </div>

                  {/* Text Description */}
                  <div className="space-y-3">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {tax.name} <span className="text-xs block text-slate-400 font-sans font-normal mt-0.5">{tax.fullName}</span>
                    </h3>
                    
                    {/* Core problem in emphasis */}
                    <p className="text-base text-[#D4AF37]/90 font-bold leading-relaxed">
                      {tax.problem}
                    </p>
 
                    {/* Detailed explanation */}
                    <p className="text-sm text-[#D9D9D9] font-normal leading-relaxed pt-3 border-t border-slate-800/50">
                      {tax.explanation}
                    </p>
                  </div>
                </div>

                {/* Footer interactive button triggers */}
                <div className="mt-8 pt-5 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-[10px] tracking-wider text-slate-500 uppercase font-bold">Análise de Guia</span>
                  <button 
                    onClick={() => handleConsultancyClick(tax.name)}
                    className="inline-flex items-center space-x-2 bg-[#0F4C81] hover:bg-[#1E3A8A] text-white py-2 px-4 rounded-lg text-xs font-bold uppercase tracking-wider border border-[#0F4C81] hover:border-[#D4AF37] transition-all duration-300 shadow-md cursor-pointer"
                  >
                    <span>Revisar meu imposto</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Out-of-the-box support Call-to-action */}
        <div className="max-w-4xl mx-auto bg-[#121212] border border-[#D4AF37]/35 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl backdrop-blur-md">
          {/* Subtle decoration vector element */}
          <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-[#0F4C81]/10 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center md:justify-between gap-8">
            <div className="space-y-3 text-center md:text-left max-w-xl">
              <div className="inline-flex items-center space-x-2 bg-[#0F4C81]/30 border border-[#0F4C81]/40 px-3 py-1 rounded-lg text-[#D4AF37] text-[11px] font-bold tracking-wider uppercase">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Atuação em Conformidade Administrativa e Judicial</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-snug">
                Recebeu uma cobrança ou deseja auditar os impostos municipais pagos nos últimos 5 anos?
              </h3>
              <p className="text-sm text-[#D9D9D9] font-normal leading-relaxed">
                Nossa assessoria tributária realiza a auditoria preventiva de lançamentos municipais, analisando as divergências legais e orientando a melhor estratégia para sua defesa fiscal.
              </p>
            </div>
            
            <div className="shrink-0 w-full md:w-auto">
              <button
                onClick={handleGeneralPFClick}
                className="w-full md:w-auto inline-flex items-center justify-center bg-[#0F4C81] hover:bg-[#1E3A8A] text-white font-extrabold uppercase tracking-widest transition-all duration-300 px-6 py-4.5 rounded-lg border border-[#0F4C81] hover:border-[#D4AF37] hover:shadow-[0_0_15px_rgba(212,175,55,0.35)] cursor-pointer text-xs"
              >
                <span>Falar com especialista PF</span>
                <ArrowRight className="w-4 h-4 ml-2.5 text-white" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
