import React from 'react';
import { MessageCircle, CalendarDays, PhoneCall, ShieldCheck } from 'lucide-react';

export default function Form() {
  const WHATSAPP_NUMBER = '5543999124760';

  const handleCTA = (type: 'whatsapp' | 'meeting' | 'call') => {
    let url = '';
    if (type === 'whatsapp') {
      const message = encodeURIComponent(
        'Olá, Dr. Murilo Romanini! Gostaria de iniciar uma análise preventiva das oportunidades tributárias da minha empresa.'
      );
      url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    } else if (type === 'meeting') {
      const message = encodeURIComponent(
        'Olá, Dr. Murilo Romanini! Desejo agendar uma reunião de diagnóstico técnico por videoconferência.'
      );
      url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    } else if (type === 'call') {
      const message = encodeURIComponent(
        'Olá, Dr. Murilo Romanini! Gostaria de falar por ligação técnica de WhatsApp sobre as soluções tributárias.'
      );
      url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="formulario-analise" className="py-24 bg-[#0B0B0B] text-white px-4 sm:px-6 lg:px-8 relative overflow-hidden border-b border-[#D4AF37]/30">
      {/* Background ambient subtle visual flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0F4C81]/[0.05] rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-2xl mx-auto relative z-10 text-center">
        
        {/* Header content */}
        <div className="mb-12">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">Canais de Acesso Rápido</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mt-3">
            Fale com um <span className="font-serif italic font-normal text-[#D4AF37]">Especialista</span>
          </h2>
          <div className="w-16 h-[2px] bg-[#D4AF37]/40 mx-auto my-6"></div>
          <p className="text-[#D9D9D9] text-base font-normal leading-relaxed max-w-md mx-auto">
            Escolha um dos canais operacionais abaixo para atendimento imediato e seguro.
          </p>
        </div>

        {/* Buttons Deck Container */}
        <div className="bg-[#121212] border border-[#D4AF37]/25 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-sm space-y-4 max-w-lg mx-auto">
          
          {/* Button 1: Atendimento Imediato WhatsApp */}
          <button
            onClick={() => handleCTA('whatsapp')}
            className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold uppercase tracking-widest py-4 px-6 rounded-lg transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center space-x-3 cursor-pointer text-xs shadow-lg shadow-[#25D366]/10 group"
          >
            <MessageCircle className="w-5 h-5 fill-current text-white group-hover:scale-110 transition duration-300" />
            <span>Falar pelo WhatsApp</span>
          </button>

          {/* Button 2: Agendar Videoconferência */}
          <button
            onClick={() => handleCTA('meeting')}
            className="w-full bg-[#0F4C81] hover:bg-[#1E3A8A] border border-[#0F4C81] hover:border-[#D4AF37] text-white font-extrabold uppercase tracking-widest py-4 px-6 rounded-lg transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center space-x-3 cursor-pointer text-xs shadow-lg hover:shadow-[0_0_15px_rgba(212,175,55,0.35)]"
          >
            <CalendarDays className="w-5 h-5 text-white transition duration-300" />
            <span>Agendar Reunião Técnica</span>
          </button>

          {/* Button 3: Ligação Telefônica */}
          <button
            onClick={() => handleCTA('call')}
            className="w-full bg-transparent border border-slate-700 hover:border-[#D4AF37] text-white font-extrabold uppercase tracking-widest py-4 px-6 rounded-lg transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center space-x-3 cursor-pointer text-xs group shadow-sm"
          >
            <PhoneCall className="w-4 h-4 text-emerald-400 group-hover:text-emerald-350 group-hover:scale-110 transition duration-300" />
            <span>Ligar via WhatsApp</span>
          </button>

          {/* Security stamp compliant with OAB */}
          <div className="flex items-start space-x-2.5 text-xs sm:text-sm text-[#D9D9D9] pt-6 border-t border-slate-800/80 font-normal text-left mt-6">
            <ShieldCheck className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Em total atendimento ao sigilo profissional constante no Código de Ética e Disciplina da OAB. Seus dados e contatos estão sob estrita segurança de dados (LGPD).
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
