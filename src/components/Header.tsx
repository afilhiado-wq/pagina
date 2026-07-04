import React, { useState } from 'react';
import { Scale, Phone, ShieldCheck, Menu, X } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed header approx
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header id="top-header" className="sticky top-0 z-50 bg-[#0B0B0B]/95 text-white shadow-xl border-b border-[#D4AF37]/30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand */}
          <div className="flex items-center space-x-3.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative flex-shrink-0 flex items-center justify-center w-11 h-11 bg-gradient-to-br from-[#0F4C81] to-[#1E3A8A] rounded-xl shadow-lg border border-[#D4AF37]/45 group transition-all duration-300 hover:scale-[1.03]">
              <Scale className="w-5.5 h-5.5 text-[#D4AF37] stroke-[1.75]" />
              <div className="absolute inset-0.5 rounded-lg border border-white/10 pointer-events-none"></div>
            </div>
            <div>
              <span className="font-serif text-sm sm:text-lg md:text-xl font-bold tracking-widest block leading-none text-white">
                MURILO ROMANINI LEITE
              </span>
              <span className="text-[8px] sm:text-[10px] text-[#D4AF37] tracking-[0.22em] font-medium block uppercase mt-1">
                ADVOCACIA TRIBUTÁRIA
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 text-xs tracking-[0.15em] uppercase font-semibold">
            <button 
              onClick={() => scrollToSection('beneficios')} 
              className="text-[#D9D9D9] hover:text-[#D4AF37] transition duration-200 cursor-pointer"
            >
              Quem se Beneficia
            </button>
            <button 
              onClick={() => scrollToSection('pessoa-fisica')} 
              className="text-[#D9D9D9] hover:text-[#D4AF37] transition duration-200 cursor-pointer"
            >
              Pessoas Físicas
            </button>
            <button 
              onClick={() => scrollToSection('como-funciona')} 
              className="text-[#D9D9D9] hover:text-[#D4AF37] transition duration-200 cursor-pointer"
            >
              Como Funciona
            </button>
            <button 
              onClick={() => scrollToSection('por-que-escolher')} 
              className="text-[#D9D9D9] hover:text-[#D4AF37] transition duration-200 cursor-pointer"
            >
              Diferenciais
            </button>
            <button 
              onClick={() => scrollToSection('solucoes')} 
              className="text-[#D4AF37] hover:text-amber-300 transition duration-200 font-bold"
            >
              Soluções Tributárias
            </button>
          </nav>

          {/* Call to action & Admin toggle */}
          <div className="hidden lg:flex items-center space-x-4">
            <button 
              onClick={() => {
                const text = encodeURIComponent("Olá, Dr. Murilo Romanini! Gostaria de solicitar uma análise das oportunidades tributárias da minha empresa.");
                window.open(`https://wa.me/5543999124760?text=${text}`, '_blank', 'noopener,noreferrer');
              }}
              className="relative overflow-hidden bg-[#0F4C81] hover:bg-[#1E3A8A] text-white px-7 py-3 rounded-lg text-xs font-bold uppercase tracking-[0.12em] transition-all duration-300 border border-[#0F4C81] hover:border-[#D4AF37] hover:shadow-[0_0_20px_rgba(212,175,55,0.35)] cursor-pointer group"
            >
              <span className="relative z-10">Solicitar Análise</span>
              <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-[#D9D9D9] hover:text-white hover:bg-slate-900 focus:outline-none"
              aria-expanded="false"
            >
              <span className="sr-only">Abrir menu</span>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F0F0F] border-t border-[#D4AF37]/30">
          <div className="px-3 py-4 space-y-1 text-sm font-medium">
            <button
              onClick={() => scrollToSection('beneficios')}
              className="block w-full text-left px-3 py-3 rounded-md text-[#D9D9D9] hover:bg-slate-900 hover:text-[#D4AF37]"
            >
              Quem se Beneficia
            </button>
            <button
              onClick={() => scrollToSection('pessoa-fisica')}
              className="block w-full text-left px-3 py-3 rounded-md text-[#D9D9D9] hover:bg-slate-900 hover:text-[#D4AF37]"
            >
              Pessoas Físicas
            </button>
            <button
              onClick={() => scrollToSection('como-funciona')}
              className="block w-full text-left px-3 py-3 rounded-md text-[#D9D9D9] hover:bg-slate-900 hover:text-[#D4AF37]"
            >
              Como Funciona
            </button>
            <button
              onClick={() => scrollToSection('por-que-escolher')}
              className="block w-full text-left px-3 py-3 rounded-md text-[#D9D9D9] hover:bg-slate-900 hover:text-[#D4AF37]"
            >
              Diferenciais
            </button>
            <button
              onClick={() => scrollToSection('solucoes')}
              className="block w-full text-left px-3 py-3 rounded-md text-[#D4AF37] hover:bg-slate-900"
            >
              Soluções Tributárias
            </button>
            <button
              onClick={() => {
                const text = encodeURIComponent("Olá, Dr. Murilo Romanini! Gostaria de solicitar uma análise das oportunidades tributárias da minha empresa.");
                window.open(`https://wa.me/5543999124760?text=${text}`, '_blank', 'noopener,noreferrer');
                setMobileMenuOpen(false);
              }}
              className="mt-4 block w-full text-center bg-[#0F4C81] hover:bg-[#1E3A8A] text-white py-3.5 rounded-xl font-bold uppercase tracking-wider transition border border-transparent hover:border-[#D4AF37] cursor-pointer"
            >
              Solicitar Análise
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
