import React, { useEffect, useRef } from 'react';
import { ShieldCheck, ArrowRight, MessageCircle, MapPin, Globe, CheckCircle2 } from 'lucide-react';

const drMuriloImg = "https://i.ibb.co/KzDWVkqt/Advogado-em-escrit-rio-de-advocacia-202606142110-1.jpg";

declare global {
  interface Window {
    VANTA?: any;
    THREE?: any;
  }
}

export default function Hero() {
  const vantaRef = useRef<HTMLDivElement>(null);
  const vantaEffect = useRef<any>(null);

  useEffect(() => {
    let resizeObserver: ResizeObserver | null = null;

    // We only initialize Vanta if the global script is loaded and we have a DOM element
    if (!vantaEffect.current && vantaRef.current && window.VANTA && window.THREE) {
      try {
        vantaEffect.current = window.VANTA.NET({
          el: vantaRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          scale: 1.00,
          scaleMobile: 1.00,
          color: 0x0f4c81,
          backgroundColor: 0x0b0b0b, // matches bg-[#0B0B0B] exactly for seamless premium integration
          points: 12.00,
          maxDistance: 22.00,
          spacing: 13.00
        });

        // Highly robust ResizeObserver to guarantee 100% height and width scaling as content dynamically renders
        if (vantaRef.current) {
          resizeObserver = new ResizeObserver(() => {
            if (vantaEffect.current && typeof vantaEffect.current.resize === 'function') {
              vantaEffect.current.resize();
            }
          });
          const parent = vantaRef.current.parentElement;
          if (parent) {
            resizeObserver.observe(parent);
          }
        }
      } catch (error) {
        console.error('Failed to initialize Vanta.js:', error);
      }
    }

    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (vantaEffect.current) {
        vantaEffect.current.destroy();
        vantaEffect.current = null;
      }
    };
  }, []);

  const handleCtaClick = () => {
    const element = document.getElementById('formulario-analise');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleWhatsappDirect = () => {
    const text = encodeURIComponent(
      "Olá, Dr. Murilo. Vi a sua página de vendas de recuperação tributária e gostaria de solicitar uma análise prévia de crédito para minha empresa."
    );
    window.open(`https://wa.me/5543999124760?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative overflow-hidden bg-[#0B0B0B] text-white pt-16 pb-24 lg:pt-28 lg:pb-36 px-4 sm:px-6 lg:px-8 border-b border-[#D4AF37]/30">
      {/* Animated Vanta.net Background */}
      <div ref={vantaRef} className="absolute inset-0 z-0 opacity-40 select-none pointer-events-none"></div>

      {/* Elegantly constrained dark ambient background glow */}
      <div className="absolute top-1/4 left-1/10 w-[500px] h-[500px] bg-[#0F4C81]/[0.05] rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/10 w-[450px] h-[450px] bg-[#0F4C81]/[0.03] rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text Content Block */}
          <div className="lg:col-span-6 space-y-8 text-left z-10">
            {/* National service badge */}
            <div className="inline-flex items-center space-x-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-4 py-1.5 rounded-xl text-[#D4AF37] text-xs font-semibold tracking-[0.15em] uppercase shadow-sm">
              <Globe className="w-3.5 h-3.5" />
              <span>Atendimento Nacional Especializado</span>
            </div>

            <div className="space-y-5">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-5.5xl font-extrabold leading-tight tracking-tight text-white">
                Sua empresa pode estar pagando <span className="font-serif italic font-normal text-[#D4AF37]">impostos além do necessário</span>.
              </h1>
              <p className="text-lg sm:text-xl text-[#D9D9D9] font-normal max-w-2xl leading-relaxed">
                Descubra se existe crédito tributário a recuperar nos últimos 5 anos de forma 100% administrativa e com total segurança jurídica.
              </p>
            </div>

            {/* Premium bullets checkmarks styled in Sophisticated Dark look */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div className="flex items-start space-x-3 bg-[#121212] p-4 rounded-xl border border-slate-800/80 shadow-md">
                <div className="flex-shrink-0 mt-0.5 text-[#D4AF37]">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <p className="text-[#D9D9D9] text-sm font-medium">Atendimento nacional digital</p>
              </div>
              <div className="flex items-start space-x-3 bg-[#121212] p-4 rounded-xl border border-slate-800/80 shadow-md">
                <div className="flex-shrink-0 mt-0.5 text-[#D4AF37]">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <p className="text-[#D9D9D9] text-sm font-medium">Análise tributária especializada</p>
              </div>
              <div className="flex items-start space-x-3 bg-[#121212] p-4 rounded-xl border border-slate-800/80 shadow-md">
                <div className="flex-shrink-0 mt-0.5 text-[#D4AF37]">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <p className="text-[#D9D9D9] text-sm font-medium">Reunião online personalizada</p>
              </div>
              <div className="flex items-start space-x-3 bg-[#121212] p-4 rounded-xl border border-slate-800/80 shadow-md">
                <div className="flex-shrink-0 mt-0.5 text-[#D4AF37]">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <p className="text-[#D9D9D9] text-sm font-medium">Recuperação administrativa e judicial</p>
              </div>
            </div>

            {/* Interactive CTA buttons in Sophisticated Dark schema */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <button
                onClick={handleCtaClick}
                className="inline-flex items-center justify-center bg-[#0F4C81] hover:bg-[#1E3A8A] text-white px-8 py-4 rounded-lg text-xs font-extrabold uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-0.5 border border-[#0F4C81] hover:border-[#D4AF37] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] cursor-pointer"
              >
                Solicitar Minha Análise
                <ArrowRight className="w-4 h-4 ml-2.5" />
              </button>
              
              <button
                onClick={handleWhatsappDirect}
                className="inline-flex items-center justify-center bg-emerald-950/30 hover:bg-[#25D366] text-emerald-400 hover:text-white border border-emerald-500/35 hover:border-emerald-400 px-8 py-4 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-0.5 shadow-[0_0_15px_rgba(37,211,102,0.15)] hover:shadow-[0_0_25px_rgba(37,211,102,0.45)] animate-whatsapp-pulse relative cursor-pointer"
              >
                <span className="absolute inset-0 bg-emerald-500/5 hover:bg-transparent rounded-xl pointer-events-none" />
                <svg 
                  viewBox="0 0 24 24" 
                  className="w-4.5 h-4.5 mr-2.5 fill-current text-emerald-400 group-hover:text-white transition-all duration-200" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Contato via WhatsApp
              </button>
            </div>

            <div className="pt-2 flex items-center space-x-3 text-xs text-[#D9D9D9] font-medium">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>Análise preliminar em conformidade total com as diretrizes de segurança jurídica da OAB.</span>
            </div>
          </div>

          {/* Photo Block Column - Optimized for high-impact visibility on both PC and mobile */}
          <div className="lg:col-span-6 relative flex justify-center z-10 lg:pl-8 px-2 sm:px-0 mt-12 lg:mt-0">
            <div className="relative group w-full max-w-sm sm:max-w-md lg:max-w-lg">
              
              {/* Vibrant Gold and Deep Blue luxury ambient glow backdrop (making the photo intensely beautiful) */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#0F4C81]/30 via-amber-500/15 to-blue-500/25 opacity-85 group-hover:opacity-100 transition-all duration-500 blur-2xl pointer-events-none animate-pulse"></div>
              
              {/* Image Container with premium double border */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-700/60 bg-[#121212] shadow-[0_25px_60px_rgba(15,76,129,0.3)] p-1.5 bg-gradient-to-b from-slate-700/50 via-slate-800 to-slate-950 transition-all duration-300 group-hover:scale-[1.01] group-hover:border-blue-500/30">
                
                {/* 3:4 Aspect ratio container */}
                <div className="relative rounded-xl overflow-hidden aspect-[3/4]">
                  <img
                    src={drMuriloImg}
                    alt="Dr. Murilo Romanini Leite - Especialista em Recuperação de Créditos Tributários"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition duration-700 transform group-hover:scale-[1.04]"
                  />
                  
                  {/* Subtle luxurious gold micro inner frame (Editorial design technique for prestigious look) */}
                  <div className="absolute inset-2.5 border border-[#D4AF37]/30 pointer-events-none rounded-lg z-20"></div>
                  
                  {/* Elegant dark overlay glow at the bottom for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-transparent to-transparent z-10"></div>
                </div>

                {/* Embedded Floating Trust Card inside image area with high-class satin look & gold touch */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-950/95 backdrop-blur-md border-t border-r border-l border-slate-800/80 border-b-2 border-b-[#D4AF37]/75 p-4 rounded-xl text-left shadow-[0_15px_35px_rgba(0,0,0,0.7)] z-25 transform transition duration-500 group-hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-serif font-bold text-white italic tracking-wide">Dr. Murilo Romanini Leite</h4>
                      <p className="text-[9px] text-[#D4AF37] tracking-widest font-mono font-medium uppercase mt-1">OAB/PR nº 56.289 | Tributarista</p>
                    </div>
                    <div className="flex flex-col items-end text-right">
                      <span className="text-[9px] font-bold text-white font-sans tracking-wide bg-[#0F4C81]/40 border border-[#0F4C81]/40 px-2 py-0.5 rounded-md shadow-sm">Atuação Digital</span>
                      <span className="text-[8px] uppercase tracking-widest text-[#D9D9D9] font-mono font-medium mt-1">Nacional</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic top badge with elegant golden borders and pulse */}
              <div className="absolute -top-4 right-4 sm:-right-4 bg-gradient-to-br from-slate-900/95 to-slate-950/95 text-white py-2.5 px-4 rounded-2xl shadow-[0_12px_30px_rgba(0,0,0,0.5)] flex items-center space-x-3 border border-[#D4AF37]/50 z-30 transition-all duration-300 hover:scale-105 hover:border-[#D4AF37]">
                <div className="text-right">
                  <p className="text-[8px] uppercase tracking-[0.18em] font-extrabold text-[#D4AF37] leading-none">ÚLTIMOS</p>
                  <p className="text-sm sm:text-base font-serif font-bold text-white leading-none mt-1">5 ANOS</p>
                </div>
                <div className="h-6 w-[1px] bg-slate-800"></div>
                <p className="text-[9px] font-bold leading-tight text-slate-200 uppercase tracking-wider max-w-[90px] text-left">
                  Tributos Recuperáveis
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
