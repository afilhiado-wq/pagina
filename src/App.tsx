import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import Sectors from './components/Sectors';
import Timeline from './components/Timeline';
import Advantages from './components/Advantages';
import IndividualTax from './components/IndividualTax';
import Form from './components/Form';
import AdminPanel from './components/AdminPanel';
import { Scale, ShieldCheck, Mail, Phone, ExternalLink, RefreshCw, MessageCircle } from 'lucide-react';

export default function App() {
  const [isAdminActive, setIsAdminActive] = useState(false);
  const [leadsUpdatedKey, setLeadsUpdatedKey] = useState(0);

  const handleLeadAddedNotification = () => {
    // Increment key to trigger a live reload inside the admin tracker panel
    setLeadsUpdatedKey(prev => prev + 1);
  };

  return (
    <div className="bg-[#0B0B0B] font-sans min-h-screen text-white transition-colors duration-300">
      
      {/* Top Header Navigation */}
      <Header />

      {/* Toggleable Admin management deck right below header */}
      {isAdminActive && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <AdminPanel 
            onClose={() => setIsAdminActive(false)} 
            leadsUpdatedKey={leadsUpdatedKey}
          />
        </div>
      )}

      {/* Main Structural Sales Funnel */}
      <main>
        
        {/* Core Hero Branding Row */}
        <Hero />

        {/* Portfólio de Soluções Tributárias */}
        <Solutions />

        {/* Segments Map - Who can benefit */}
        <Sectors />

        {/* Individual Contributors - Physical Person (PF) Focus */}
        <IndividualTax />

        {/* Process Roadmap - How it operates */}
        <Timeline />

        {/* Authority validation - Why pick Dr. Murilo Romanini + FAQ */}
        <Advantages />

        {/* Conversional Lead capture desk */}
        <Form />

      </main>

      {/* Premium Footer Branding & requested formal Legal Disclaimer */}
      <footer className="bg-[#0B0B0B] text-white border-t border-[#D4AF37]/30 pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-slate-800 pb-12">
            
            {/* Column 1: Brand details */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="bg-[#0F4C81]/20 p-2 rounded-lg border border-[#0F4C81]/30 text-[#D4AF37]">
                  <Scale className="w-5 h-5" />
                </div>
                <span className="font-serif text-base font-bold tracking-[0.25em] text-white">
                  MURILO ROMANINI
                </span>
              </div>
              <p className="text-sm text-[#D9D9D9] max-w-sm font-normal leading-relaxed">
                Advocacia tributária especializada focada em auditorias fiscais preventivas, planejamento corporativo, recuperação de tributos monofásicos em todo o Brasil.
              </p>
              <div className="flex items-center space-x-2.5 text-xs text-[#D4AF37] font-bold font-mono">
                <ShieldCheck className="w-4 h-4" />
                <span>Atuação em Conformidade com OAB e LGPD</span>
              </div>
            </div>

            {/* Column 2: Legal structure indices and bookmarks */}
            <div className="md:col-span-4 space-y-4 text-xs sm:text-sm">
              <h4 className="font-serif text-base font-bold text-white mt-1">Canais Operacionais</h4>
              <ul className="space-y-2.5 text-[#D9D9D9] font-normal block">
                <li className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>WhatsApp: (43) 99912-4760</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>contato@romaniniadvocacia.com.br</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="font-bold text-[#D4AF37]">OAB:</span>
                  <span>OAB/PR nº 56.289</span>
                </li>
              </ul>
            </div>

            {/* Column 3: Professional indicator */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-slate-450">Atendimento Digital</h4>
              <p className="text-sm text-[#D9D9D9] font-normal leading-relaxed">
                Reuniões corporativas estratégicas por Zoom, Meet ou Teams para qualquer município do território brasileiro com total segurança jurídica.
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center px-2.5 py-1 rounded bg-[#0F4C81]/20 text-[#D4AF37] text-[10px] font-bold border border-[#0F4C81]/30">
                  ● Consultor Online
                </span>
              </div>
            </div>

          </div>

          {/* Requested Formal Disclaimer */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">Aviso Legal Obrigatório</h4>
            <div className="bg-[#121212] p-5 rounded-xl border border-slate-800/80 text-xs text-[#D9D9D9] font-normal leading-relaxed text-left">
              AVISO LEGAL: A análise preliminar não constitui parecer jurídico definitivo. Toda medida tributária depende da análise individualizada da documentação e da situação específica de cada empresa.
            </div>
          </div>

          {/* Final Copyright */}
          <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-normal gap-4">
            <p>© {new Date().getFullYear()} Dr. Murilo Romanini Advocacia. Todos os direitos reservados.</p>
            <div className="flex space-x-4">
              <span className="flex items-center space-x-0.5">
                <span>Desenvolvido no AI Studio</span>
                <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </div>

        </div>
      </footer>

      {/* Botão Flutuante de WhatsApp Pulsante */}
      <div className="fixed bottom-6 right-6 z-[60] flex items-center gap-3">
        <div className="relative flex items-center justify-center">
          {/* Staggered double pulsing background rings */}
          <span className="absolute inline-flex h-16 w-16 animate-whatsapp-ping rounded-full bg-emerald-500/40 opacity-75"></span>
          <span className="absolute inline-flex h-16 w-16 animate-whatsapp-ping-delayed rounded-full bg-emerald-500/20 opacity-60"></span>
          
          <a
            href="https://wa.me/5543999124760"
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex rounded-full h-15 w-15 bg-[#25D366] hover:bg-[#20ba5a] text-white items-center justify-center shadow-[0_0_25px_rgba(37,211,102,0.5)] transition-all duration-300 hover:scale-115 active:scale-95 animate-whatsapp-pulse cursor-pointer"
            title="Atendimento Imediato via WhatsApp"
          >
            {/* Official high-resolution WhatsApp SVG Logo */}
            <svg 
              viewBox="0 0 24 24" 
              className="w-8 h-8 fill-white" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
        </div>
      </div>

    </div>
  );
}
