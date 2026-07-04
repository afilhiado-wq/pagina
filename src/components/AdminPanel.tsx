import React, { useState, useEffect } from 'react';
import { Users, Search, Download, Trash2, Key, CheckCircle, RefreshCw, X, FileSpreadsheet, Eye } from 'lucide-react';
import { Lead } from '../types';

interface AdminPanelProps {
  onClose: () => void;
  leadsUpdatedKey: number;
}

export default function AdminPanel({ onClose, leadsUpdatedKey }: AdminPanelProps) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRegime, setFilterRegime] = useState('All');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  // Default security credential
  const CORRECT_PIN = '1234';

  useEffect(() => {
    // Check if authenticated in current session
    const authed = sessionStorage.getItem('romaniniLeiteAdminAuthed') === 'true';
    if (authed) {
      setIsAuthenticated(true);
    }
    loadLeads();
  }, [leadsUpdatedKey]);

  const loadLeads = () => {
    try {
      const stored = localStorage.getItem('romaniniLeiteLeads');
      if (stored) {
        setLeads(JSON.parse(stored));
      } else {
        // Mock some default leads for the admin to see or play with!
        const demoLeads: Lead[] = [
          {
            id: 'l1',
            name: 'Carlos Schmidt',
            company: 'Schmidt Ecommerce ME',
            phone: '(11) 98765-4321',
            segment: 'ecommerce',
            taxRegime: 'Simples Nacional',
            monthlyRevenue: 120000,
            mainQuery: 'Temos dúvidas se estamos recolhendo PIS/COFINS monofásico duas vezes. Vendemos perfumaria online e acreditamos que a contabilidade unificou tudo nas alíquotas comuns.',
            timestamp: '15/06/2026, 14:32:10',
            potentialRecoveryEstimate: 396000,
            status: 'Pendente'
          },
          {
            id: 'l2',
            name: 'Ana Paula Ramos',
            company: 'Ramos Gestão de Software S/A',
            phone: '(21) 99123-4567',
            segment: 'tecnologia',
            taxRegime: 'Lucro Real',
            monthlyRevenue: 450000,
            mainQuery: 'Habilitação para compensação administrativa de créditos sobre servidores internacionais (AWS). Gostaria de agilizar isso sem processo judicial.',
            timestamp: '16/06/2026, 09:12:45',
            potentialRecoveryEstimate: 5346000,
            status: 'Contatado'
          }
        ];
        localStorage.setItem('romaniniLeiteLeads', JSON.stringify(demoLeads));
        setLeads(demoLeads);
      }
    } catch (err) {
      console.error("Erro ao carregar leads:", err);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === CORRECT_PIN) {
      setIsAuthenticated(true);
      sessionStorage.setItem('romaniniLeiteAdminAuthed', 'true');
      setPinError('');
    } else {
      setPinError('PIN de acesso incorreto. Dica: use "1234"');
    }
  };

  const handleStatusChange = (leadId: string, newStatus: 'Pendente' | 'Contatado' | 'Concluído') => {
    const updated = leads.map(l => {
      if (l.id === leadId) {
        return { ...l, status: newStatus };
      }
      return l;
    });
    setLeads(updated);
    localStorage.setItem('romaniniLeiteLeads', JSON.stringify(updated));
    if (selectedLead?.id === leadId) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
  };

  const handleDeleteLead = (leadId: string) => {
    if (confirm("Tem certeza que deseja remover este lead permanentemente?")) {
      const updated = leads.filter(l => l.id !== leadId);
      setLeads(updated);
      localStorage.setItem('romaniniLeiteLeads', JSON.stringify(updated));
      if (selectedLead?.id === leadId) {
        setSelectedLead(null);
      }
    }
  };

  const handleClearAll = () => {
    if (confirm("ATENÇÃO: Deseja apagar TODOS os leads salvos localmente?")) {
      localStorage.removeItem('romaniniLeiteLeads');
      setLeads([]);
      setSelectedLead(null);
    }
  };

  // Export JSON
  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(leads, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Leads_RecuperacaoTributaria_MuriloRomanini_${new Date().toLocaleDateString('pt-BR')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Export clean CSV
  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "ID,Data/Hora,Responsavel,Empresa,Telefone,Status,Segmento,Regime,Faturamento,PrevisaoCredito,Duvida\n";
    
    leads.forEach(l => {
      const row = [
        l.id,
        `"${l.timestamp}"`,
        `"${l.name}"`,
        `"${l.company}"`,
        `"${l.phone}"`,
        l.status,
        l.segment,
        l.taxRegime,
        l.monthlyRevenue,
        l.potentialRecoveryEstimate,
        `"${l.mainQuery.replace(/"/g, '""')}"`
      ].join(",");
      csvContent += row + "\n";
    });

    const fileEncoded = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", fileEncoded);
    link.setAttribute("download", `Leads_AuditoriaTributaria_${new Date().toLocaleDateString('pt-BR')}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.phone.includes(searchTerm);
    const matchesRegime = filterRegime === 'All' || lead.taxRegime === filterRegime;
    return matchesSearch && matchesRegime;
  });

  const formatBRL = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-850 text-white relative z-40 max-w-7xl mx-auto my-4 rounded-2xl shadow-2xl p-4 sm:p-8 animate-fade-in">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-4 mb-6">
        <div className="flex items-center space-x-3">
          <Users className="w-6 h-6 text-amber-500" />
          <div>
            <h2 className="text-lg font-serif font-medium text-white uppercase tracking-wider">
              Painel Interno de Gestão de Leads
            </h2>
            <p className="text-xs text-zinc-500 font-light">
              Consulte faturas de simulação e mensagens enviadas pelos clientes da Landing Page.
            </p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-1 rounded-full text-zinc-500 hover:text-white hover:bg-zinc-800 transition cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {!isAuthenticated ? (
        // Locked state / PIN form
        <div className="max-w-md mx-auto py-12 text-center space-y-6">
          <div className="w-16 h-16 bg-amber-600/15 rounded-full flex items-center justify-center mx-auto text-amber-500">
            <Key className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-lg font-medium text-zinc-100">Acesso Restrito ao Administrador</h3>
            <p className="text-xs text-zinc-400 font-light max-w-xs mx-auto">
              Insira o PIN padrão de auditor para visualizar os leads salvos em seu banco local fictício.
            </p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <input
                type="password"
                placeholder="Insira o PIN (padrão: 1234)"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                maxLength={4}
                className="w-full text-center tracking-widest bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3.5 text-zinc-200 text-lg font-mono focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
              {pinError && <p className="text-red-400 text-xs font-semibold">{pinError}</p>}
            </div>
            <button
              type="submit"
              className="w-full bg-amber-600 hover:bg-amber-500 text-zinc-950 font-bold uppercase tracking-wider py-3.5 rounded-xl transition cursor-pointer text-xs"
            >
              Liberar Painel
            </button>
          </form>
        </div>
      ) : (
        // Safe unlocked logs environment
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Leads List panel */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Toolbar search & exports */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-zinc-950 p-4 rounded-xl border border-zinc-850">
              <div className="relative w-full sm:w-60">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Pesquisar..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-zinc-900 border border-zinc-800 focus:border-amber-500 rounded-lg text-xs sm:text-sm focus:outline-none text-zinc-200"
                />
              </div>

              <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                <button
                  onClick={handleExportCSV}
                  className="p-2 bg-zinc-900 border border-zinc-800 hover:border-amber-500 text-amber-500 font-semibold rounded-lg text-xs flex items-center space-x-1 cursor-pointer transition"
                  title="Exportar para Excel / CSV"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Excel</span>
                </button>
                <button
                  onClick={handleExportJSON}
                  className="p-2 bg-zinc-900 border border-zinc-800 hover:border-white text-zinc-400 font-semibold rounded-lg text-xs flex items-center space-x-1 cursor-pointer transition"
                  title="Exportar backup JSON"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">JSON</span>
                </button>
                <button
                  onClick={handleClearAll}
                  className="p-2 bg-zinc-900 border border-red-950/40 hover:border-red-500 text-red-400 rounded-lg text-xs flex items-center space-x-1 cursor-pointer transition"
                  title="Limpar todos"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Limpar Fichas</span>
                </button>
              </div>
            </div>

            {/* Leads map structure */}
            <div className="max-h-[500px] overflow-y-auto space-y-3 pr-2 scrollbar-thin">
              {filteredLeads.length === 0 ? (
                <div className="text-center py-12 border border-zinc-850 rounded-xl bg-zinc-950/20 text-zinc-500 text-sm font-light">
                  Nenhum registro de lead localizado com os parâmetros inseridos.
                </div>
              ) : (
                filteredLeads.map((lead) => (
                  <div
                    key={lead.id}
                    onClick={() => setSelectedLead(lead)}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition flex items-center justify-between ${
                      selectedLead?.id === lead.id
                        ? 'bg-zinc-800 border-amber-600/50 shadow-lg'
                        : 'bg-zinc-950/45 hover:bg-zinc-950 border-zinc-850 hover:border-zinc-800'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-serif font-medium text-zinc-100">{lead.name}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${
                          lead.status === 'Pendente' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                          lead.status === 'Contatado' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                          'bg-emerald-500/25 text-emerald-400 border border-emerald-500/30'
                        }`}>
                          {lead.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 font-light">{lead.company} • {lead.phone}</p>
                      <p className="text-[10px] text-amber-400 font-mono font-medium">Est.: {formatBRL(lead.potentialRecoveryEstimate)}</p>
                    </div>

                    <div className="flex items-center space-x-3 text-zinc-500">
                      <span className="text-[9px] font-mono text-zinc-500">{lead.timestamp.split(',')[0]}</span>
                      <Eye className="w-4 h-4 hover:text-white" />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Detailed Selected Lead Panel - Right side */}
          <div className="lg:col-span-5 bg-zinc-950 p-5 rounded-2xl border border-zinc-850 text-left min-h-[400px] flex flex-col justify-between">
            {selectedLead ? (
              <div className="space-y-6">
                <div className="border-b border-zinc-850 pb-3 flex justify-between items-start">
                  <div>
                    <h3 className="text-base font-serif font-medium text-amber-500">{selectedLead.name}</h3>
                    <p className="text-xs text-zinc-400">{selectedLead.company}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedLead(null)}
                    className="text-zinc-500 hover:text-white text-[10px] uppercase font-bold tracking-wider border border-zinc-800 px-2 py-1 rounded cursor-pointer transition"
                  >
                    Fechar Detalhe
                  </button>
                </div>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="grid grid-cols-2 gap-3.5">
                    <div>
                      <span className="block text-[10px] uppercase font-bold text-zinc-500">Telefone</span>
                      <span className="font-mono text-zinc-100">{selectedLead.phone}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase font-bold text-zinc-500">Data e Hora</span>
                      <span className="text-zinc-100">{selectedLead.timestamp}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase font-bold text-zinc-500">Regime Contábil</span>
                      <span className="text-amber-500 text-xs font-semibold">{selectedLead.taxRegime}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase font-bold text-zinc-500">Setor Comercial</span>
                      <span className="text-zinc-200 text-xs capitalize">{selectedLead.segment}</span>
                    </div>
                  </div>

                  <div className="border border-zinc-800 p-3 rounded-lg bg-zinc-900 space-y-1">
                    <span className="block text-[10px] uppercase font-bold text-zinc-500">Estimativa do Crédito Mapeado</span>
                    <span className="text-lg font-bold text-amber-500 font-mono leading-none sm:text-xl">
                      {formatBRL(selectedLead.potentialRecoveryEstimate)}
                    </span>
                    <p className="text-[9px] text-zinc-500 font-light mt-1">Estimativa de PIS/COFINS e ICMS-ST dos últimos 5 anos de faturamento.</p>
                  </div>

                  <div className="space-y-1">
                    <span className="block text-[10px] uppercase font-bold text-zinc-500">Problema Tributário Relatado</span>
                    <blockquote className="bg-zinc-900 border-l border-amber-500 p-3 rounded text-zinc-300 leading-relaxed text-xs italic">
                      "{selectedLead.mainQuery}"
                    </blockquote>
                  </div>

                  {/* Status Toggle buttons */}
                  <div className="pt-4 border-t border-zinc-850 space-y-2">
                    <span className="block text-[10px] uppercase font-bold text-zinc-500 mb-2">Alterar Status Interno</span>
                    <div className="grid grid-cols-3 gap-2 text-[11px] font-semibold text-center">
                      <button
                        onClick={() => handleStatusChange(selectedLead.id, 'Pendente')}
                        className={`py-1.5 rounded transition cursor-pointer ${
                          selectedLead.status === 'Pendente' 
                            ? 'bg-amber-500 text-zinc-950 shadow' 
                            : 'bg-zinc-900 hover:bg-zinc-850 text-zinc-400'
                        }`}
                      >
                        Pendente
                      </button>
                      <button
                        onClick={() => handleStatusChange(selectedLead.id, 'Contatado')}
                        className={`py-1.5 rounded transition cursor-pointer ${
                          selectedLead.status === 'Contatado' 
                            ? 'bg-blue-500 text-white shadow' 
                            : 'bg-zinc-900 hover:bg-zinc-850 text-zinc-400'
                        }`}
                      >
                        Contatado
                      </button>
                      <button
                        onClick={() => handleStatusChange(selectedLead.id, 'Concluído')}
                        className={`py-1.5 rounded transition cursor-pointer ${
                          selectedLead.status === 'Concluído' 
                            ? 'bg-emerald-600 text-zinc-950 shadow' 
                            : 'bg-zinc-900 hover:bg-zinc-850 text-zinc-400'
                        }`}
                      >
                        Concluído
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-zinc-850 text-xs">
                  <button
                    onClick={() => {
                      const text = encodeURIComponent(`Olá, ${selectedLead.name}. Sou o Dr. Murilo Romanini. Li sua solicitação referente à empresa ${selectedLead.company} no enquadramento ${selectedLead.taxRegime} e gostaria de dar início ao diagnóstico.`);
                      window.open(`https://wa.me/${selectedLead.phone.replace(/\D/g, '') || '5511999999999'}?text=${text}`, '_blank');
                    }}
                    className="bg-emerald-650 hover:bg-emerald-550 text-zinc-950 px-3 py-2 rounded font-bold flex items-center space-x-1 cursor-pointer transition uppercase tracking-wider text-[10px]"
                  >
                    <span>Seguir no WhatsApp</span>
                  </button>

                  <button
                    onClick={() => handleDeleteLead(selectedLead.id)}
                    className="text-red-400 hover:text-red-350 border border-red-950/40 hover:border-red-500/80 px-2.5 py-1.5 rounded cursor-pointer transition"
                  >
                    Remover Lead
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-24 space-y-4 my-auto">
                <Users className="w-12 h-12 text-zinc-700 mx-auto" />
                <h4 className="font-serif font-medium text-zinc-500">Nenhum Registro Selecionado</h4>
                <p className="text-xs text-zinc-400 max-w-xs mx-auto font-light leading-relaxed">
                  Clique em um dos leads listados ao lado para consultar a auditoria simulada, os canais de contato formulados e a principal dúvida do cliente.
                </p>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
