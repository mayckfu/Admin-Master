/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Covenant, DocumentChecklist } from '../types';

interface CovenantDetailsViewProps {
  covenant: Covenant;
  onBackToDashboard: () => void;
  onUpdateDocumentStatus: (covenantId: string, docId: string, newStatus: DocumentChecklist['status']) => void;
  onAddDocument: (covenantId: string, newDoc: Omit<DocumentChecklist, 'id'>) => void;
  onUpdateCovenantStatus: (covenantId: string, status: Covenant['status']) => void;
}

type TabType = 'resumo' | 'dados_gerais' | 'financeiro' | 'checklist' | 'anexos' | 'diligencias' | 'historico';

export default function CovenantDetailsView({
  covenant,
  onBackToDashboard,
  onUpdateDocumentStatus,
  onAddDocument,
  onUpdateCovenantStatus
}: CovenantDetailsViewProps) {
  const [activeTab, setActiveTab] = useState<TabType>('checklist');
  const [isFormalizacaoOpen, setIsFormalizacaoOpen] = useState(true);
  const [isExecucaoOpen, setIsExecucaoOpen] = useState(true);
  const [isFinanceiroOpen, setIsFinanceiroOpen] = useState(false);

  // New document submission state
  const [showAddDocForm, setShowAddDocForm] = useState(false);
  const [newDocName, setNewDocName] = useState('');
  const [newDocType, setNewDocType] = useState<'Formalização' | 'Execução' | 'Financeiro'>('Formalização');
  const [newDocResponsable, setNewDocResponsable] = useState('');

  // Status simulation triggers
  const [isPdfExporting, setIsPdfExporting] = useState(false);

  // Filter documents under active tab logic/rendering
  const docs = covenant.documents || [];
  const formalizacaoDocs = docs.filter((d) => d.type === 'Formalização');
  const execucaoDocs = docs.filter((d) => d.type === 'Execução');
  const financeiroDocs = docs.filter((d) => d.type === 'Financeiro');

  // Documentation percentage
  const totalDocs = docs.length || 1;
  const verifiedDocsCount = docs.filter((d) => d.status === 'VERIFICADO').length;
  const calculatedPercentage = Math.round((verifiedDocsCount / totalDocs) * 100);

  // Currency formatting BRL helper
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(val);
  };

  // Document file upload simulation
  const handleUploadClick = (docId: string, docName: string) => {
    const confirmUpload = confirm(`Deseja enviar/upload do arquivo para o documento "${docName}"?`);
    if (confirmUpload) {
      onUpdateDocumentStatus(covenant.id, docId, 'VERIFICADO');
      alert(`Documento "${docName}" anexado com sucesso e status alterado para VERIFICADO!`);
    }
  };

  // Document verification override
  const handleToggleVerify = (docId: string, currentStatus: DocumentChecklist['status']) => {
    const nextStatus: DocumentChecklist['status'] = currentStatus === 'VERIFICADO' ? 'PENDENTE' : 'VERIFICADO';
    onUpdateDocumentStatus(covenant.id, docId, nextStatus);
  };

  // Add a new document to the checklist
  const handleAddDocSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName.trim() || !newDocResponsable.trim()) {
      alert('Preencha os campos de nome e responsável do documento.');
      return;
    }

    onAddDocument(covenant.id, {
      name: newDocName,
      status: 'PENDENTE',
      date: new Date().toLocaleDateString('pt-BR'),
      responsable: newDocResponsable,
      type: newDocType
    });

    setNewDocName('');
    setNewDocResponsable('');
    setShowAddDocForm(false);
    
    // Automatically open the target fold
    if (newDocType === 'Formalização') setIsFormalizacaoOpen(true);
    if (newDocType === 'Execução') setIsExecucaoOpen(true);
    if (newDocType === 'Financeiro') setIsFinanceiroOpen(true);
  };

  const handleExportPDF = () => {
    setIsPdfExporting(true);
    setTimeout(() => {
      setIsPdfExporting(false);
      alert(`Relatório de Desempenho do convênio "${covenant.id}" gerado e exportado com sucesso! (Demonstração de PDF gravada)`);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <button
        onClick={onBackToDashboard}
        className="flex items-center gap-2 text-primary font-bold text-sm hover:underline hover:text-opacity-80 transition-colors focus:outline-none cursor-pointer"
      >
        <span className="material-symbols-outlined text-[18px]">arrow_back</span>
        Voltar para o Dashboard
      </button>

      {/* Summary Banner */}
      <div className="bg-white rounded-2xl border border-outline-variant shadow-xs p-6 relative overflow-hidden">
        {/* Brand Accent bar */}
        <div className="absolute top-0 left-0 w-2 h-full bg-primary" />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pl-2">
          <div className="space-y-3 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-secondary-container/20 text-[#af195f] font-bold text-[11px] tracking-wide uppercase">
                Convênio {covenant.id}
              </span>
              <span className="px-3 py-1 rounded-full bg-on-tertiary-fixed-variant text-white font-bold text-[11px] uppercase tracking-wide">
                {covenant.status === 'EM_EXECUCAO' && 'Em Execução'}
                {covenant.status === 'EM_PRESTACAO_CONTAS' && 'Em Prestação de Contas'}
                {covenant.status === 'DILIGENCIA' && 'Em Diligência Crítica'}
                {covenant.status === 'PLANO' && 'Em Elaboração'}
                {covenant.status === 'APROVADO' && 'Aprovado'}
              </span>

              {/* Status Selector switcher */}
              <select
                value={covenant.status}
                onChange={(e) => onUpdateCovenantStatus(covenant.id, e.target.value as Covenant['status'])}
                className="ml-2 text-xs bg-slate-100 border border-slate-300 text-slate-800 rounded px-2 py-0.5 font-bold focus:outline-none"
              >
                <option value="PLANO">Modificar p/ Plano</option>
                <option value="EM_EXECUCAO">Modificar p/ Execução</option>
                <option value="EM_PRESTACAO_CONTAS">Modificar p/ Prest. Contas</option>
                <option value="DILIGENCIA">Modificar p/ Diligência</option>
                <option value="APROVADO">Modificar p/ Aprovado</option>
              </select>
            </div>

            <h2 className="font-headline-lg text-2xl font-black text-on-surface leading-tight tracking-tight">
              {covenant.title}
            </h2>

            <div className="flex flex-wrap items-center gap-6 pt-1 text-sm">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-on-surface-variant font-fill" style={{ fontVariationSettings: "'FILL' 1" }}>
                  payments
                </span>
                <span className="font-bold text-on-surface">{formatCurrency(covenant.value)}</span>
              </div>
              <div className="flex items-center gap-2 text-on-surface-variant">
                <span className="material-symbols-outlined">calendar_today</span>
                <span className="font-semibold text-xs text-on-surface-variant">
                  Vigência: <strong className="text-on-surface">{covenant.vigencia}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Circle Progression indicator overlay */}
          <div className="flex flex-col items-center">
            <div className="relative w-28 h-28 select-none">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  className="text-slate-100"
                  cx="56"
                  cy="56"
                  fill="transparent"
                  r="44"
                  stroke="currentColor"
                  strokeWidth="8"
                />
                <circle
                  className="text-primary transition-all duration-700"
                  cx="56"
                  cy="56"
                  fill="transparent"
                  r="44"
                  stroke="currentColor"
                  strokeDasharray="276.46"
                  strokeDashoffset={276.46 - (276.46 * calculatedPercentage) / 100}
                  strokeLinecap="round"
                  strokeWidth="8"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-black text-2xl text-primary leading-none">{calculatedPercentage}%</span>
                <span className="text-[10px] font-extrabold text-on-surface-variant/70 uppercase">Concluído</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation Menu */}
      <div className="flex items-center border-b border-outline-variant overflow-x-auto no-scrollbar scroll-smooth">
        {[
          { id: 'resumo', label: 'Resumo Geral' },
          { id: 'dados_gerais', label: 'Dados Gerais' },
          { id: 'financeiro', label: 'Financeiro' },
          { id: 'checklist', label: 'Checklist Documental' },
          { id: 'anexos', label: `Anexos (${docs.length})` },
          { id: 'diligencias', label: 'Diligências Históricas' },
          { id: 'historico', label: 'Log de Auditoria' }
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as TabType);
              }}
              className={`px-5 py-3 font-bold text-sm whitespace-nowrap transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'text-primary border-b-4 border-primary'
                  : 'text-on-surface-variant/75 hover:text-primary'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content Columns: Tab renderized or default to checklist view */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* Main interactive area */}
        <div className="col-span-12 lg:col-span-8 space-y-6">

          {/* 1. ABAS COMPLEMENTARES INTERATIVAS */}
          {activeTab === 'resumo' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-outline-variant p-6 space-y-5"
            >
              <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider border-b border-gray-100 pb-2">
                Resumo de Cumprimento de Metas (Compliance)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-green-50/50 border border-green-200/55 rounded-xl space-y-1">
                  <span className="material-symbols-outlined text-green-600">verified</span>
                  <p className="font-bold text-xs text-green-800">Regularidade Fiscal</p>
                  <p className="text-[11px] text-on-surface-variant/80">
                    O proponente possui certidões de FGTS, INSS e Receita Federal validadas eletronicamente para novos empenhos.
                  </p>
                </div>
                <div className="p-4 bg-primary-fixed/30 border border-primary/10 rounded-xl space-y-1">
                  <span className="material-symbols-outlined text-primary font-fill" style={{ fontVariationSettings: "'FILL' 1" }}>
                    finance_mode
                  </span>
                  <p className="font-bold text-xs text-[#af195f]">Aprovação Contábil</p>
                  <p className="text-[11px] text-on-surface-variant/80">
                    Previsão orçamentária para a contrapartida estadual aprovada na rubrica da SES-CE.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-on-surface-variant uppercase">Estatísticas do Ativo</h4>
                <div className="p-3.5 bg-slate-50 border border-outline-variant/30 rounded-xl grid grid-cols-3 text-center divide-x divide-gray-200">
                  <div>
                    <span className="text-[10px] text-on-surface-variant/70 font-bold block uppercase">Documentação</span>
                    <strong className="text-lg text-primary font-black block mt-1">{calculatedPercentage}%</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-on-surface-variant/70 font-bold block uppercase">Fiscais Escopo</span>
                    <strong className="text-lg text-on-surface font-black block mt-1">{covenant.team.length} credenciados</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-on-surface-variant/70 font-bold block uppercase">Prazo de Vigência</span>
                    <strong className="text-[11px] text-on-surface font-bold block mt-2.5 truncate">{covenant.vigencia}</strong>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'dados_gerais' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-outline-variant p-6 space-y-4"
            >
              <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider border-b border-gray-100 pb-2">
                Cadastro e Informações do Medical Instrument
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-on-surface-variant/70 uppercase">CNPJ Proponente</span>
                  <p className="font-mono font-bold text-on-surface">07.032.553/0001-57</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-on-surface-variant/70 uppercase">Processo SPU Estadual</span>
                  <p className="font-mono font-bold text-on-surface">SPU-CE #4892415/2023</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-on-surface-variant/70 uppercase">Órgão Convenente</span>
                  <p className="font-bold text-on-surface">{covenant.convenente}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-on-surface-variant/70 uppercase">Agente Regulador</span>
                  <p className="font-bold text-on-surface">{covenant.concedente}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 text-[11px] text-on-surface-variant font-semibold space-y-1">
                <p>⚠️ <strong>Aviso legal:</strong> Este convênio de saúde encontra-se amparado pela Lei de Licitações Públicas e pelas portarias orçamentárias descritas no plano de aplicação aprovado.</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'financeiro' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-outline-variant p-6 space-y-4"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider">
                  Extrato e Contrapartidas Vinculadas
                </h3>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded font-bold">
                  Conta Corrente Ativa
                </span>
              </div>

              {/* Balances specific for this covenant */}
              <div className="grid grid-cols-3 gap-3 text-center border-b border-gray-100 pb-4">
                <div className="p-2 bg-neutral-50 rounded-xl">
                  <span className="text-[9px] text-on-surface-variant/70 font-bold block uppercase">Pactuado</span>
                  <strong className="text-sm text-primary font-black block mt-1">{formatCurrency(covenant.value)}</strong>
                </div>
                <div className="p-2 bg-neutral-50 rounded-xl">
                  <span className="text-[9px] text-on-surface-variant/70 font-bold block uppercase">Liquidado</span>
                  <strong className="text-sm text-on-surface font-black block mt-1">
                    {formatCurrency(covenant.spentValue || covenant.value * (calculatedPercentage / 100))}
                  </strong>
                </div>
                <div className="p-2 bg-neutral-50 rounded-xl">
                  <span className="text-[9px] text-on-surface-variant/70 font-bold block uppercase">Saldo Proporcional</span>
                  <strong className="text-sm text-green-700 font-black block mt-1">
                    {formatCurrency(covenant.value - (covenant.spentValue || covenant.value * (calculatedPercentage / 100)))}
                  </strong>
                </div>
              </div>

              {/* Transactions filtered for this covenant ID */}
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase">Movimentação Financeira Simples (Razão)</p>
                <div className="space-y-1.5 max-h-40 overflow-y-auto custom-scrollbar text-xs">
                  <div className="flex justify-between p-2 rounded bg-green-50/50 border border-green-100">
                    <div>
                      <p className="font-bold text-on-surface">Aporte de Parcela Estadual (V: 50%)</p>
                      <p className="text-[9px] text-on-surface-variant/70">12/01/2024 • Tesouraria SES-CE</p>
                    </div>
                    <span className="font-bold text-green-700">+{formatCurrency(covenant.value * 0.5)}</span>
                  </div>
                  {calculatedPercentage > 20 && (
                    <div className="flex justify-between p-2 rounded bg-red-50/50 border border-red-100/60">
                      <div>
                        <p className="font-bold text-on-surface">Pagamento de Nota Fiscal Executiva de Obras</p>
                        <p className="text-[9px] text-on-surface-variant/70">15/02/2024 • Fiscal Roberto G.</p>
                      </div>
                      <span className="font-bold text-[#ba1a1a]">-{formatCurrency(covenant.value * 0.25)}</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'anexos' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-outline-variant p-6 space-y-4"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider">
                  Lista de Arquivos Deste Convênio ({docs.length})
                </h3>
                <button
                  onClick={() => setShowAddDocForm(true)}
                  className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded hover:bg-primary hover:text-white transition-all"
                >
                  + Novo Anexo
                </button>
              </div>

              <div className="space-y-2 max-h-80 overflow-y-auto custom-scrollbar">
                {docs.map((doc) => (
                  <div key={doc.id} className="p-3 bg-neutral-50 rounded-xl border border-outline-variant/30 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[18px]">picture_as_pdf</span>
                      <div>
                        <p className="text-xs font-bold text-on-surface">{doc.name}</p>
                        <p className="text-[9px] text-on-surface-variant/70 uppercase">Etapa: {doc.type} • Status: {doc.status}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => alert(`Acessando visualizador digital para "${doc.name}"`)}
                      className="p-1 hover:text-primary transition-colors hover:bg-slate-200/50 rounded material-symbols-outlined text-sm"
                    >
                      visibility
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'diligencias' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-outline-variant p-6 space-y-4"
            >
              <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider border-b border-gray-100 pb-2">
                Diligências Técnicas de Auditoria
              </h3>
              
              {covenant.criticalAlert ? (
                <div className="p-4 bg-error-container/20 border-l-4 border-error rounded-xl space-y-2">
                  <p className="font-bold text-xs text-on-error-container">Notificação de Diligência do Fiscal de Obras</p>
                  <p className="text-xs text-on-surface-variant font-medium leading-normal">
                    {covenant.criticalAlert}
                  </p>
                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => {
                        const solve = confirm('Deseja regularizar eletronicamente esta diligência no SIGEC Saúde?');
                        if (solve) {
                          // Trigger update of a document and clear alert administratively
                          alert('Diligência regularizada administrativamente. A certidão negativa passará a constar como atualizada e válida.');
                        }
                      }}
                      className="px-3 py-1 bg-[#ba1a1a] hover:bg-opacity-90 text-white font-bold rounded text-[10px] transition-all"
                    >
                      Resolver Diligência
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 text-on-surface-variant/60">
                  <span className="material-symbols-outlined text-green-500 text-4xl mb-1 flex justify-center">task_alt</span>
                  <p className="text-xs font-bold">Nenhuma diligência técnica crítica ativa no momento.</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'historico' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-outline-variant p-6 space-y-4"
            >
              <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider border-b border-gray-100 pb-2">
                Log Eletrônico de Auditoria (Demonstração AuditTrail)
              </h3>
              <div className="space-y-3 max-h-64 overflow-y-auto custom-scrollbar text-xs">
                <div className="p-2.5 bg-neutral-50 rounded-lg border-l-2 border-primary space-y-1">
                  <p className="font-bold text-on-surface text-[11px]">Audit: Alteração de Estado Geral</p>
                  <p className="text-[10px] text-on-surface-variant">
                    Dra. Helena Souza alterou o status do convênio {covenant.id} para <strong>{covenant.status}</strong>.
                  </p>
                  <span className="text-[9px] text-on-surface-variant/60 font-mono block">Data: {new Date().toLocaleDateString('pt-BR')} • IP: 187.12.89.21</span>
                </div>
                <div className="p-2.5 bg-neutral-50 rounded-lg border-l-2 border-slate-400 space-y-1">
                  <p className="font-bold text-on-surface text-[11px]">Audit: Verificação de Documentos</p>
                  <p className="text-[10px] text-on-surface-variant">
                    O fiscal técnico de Sobral chancelou a validade do Plano de Trabalho para liberação da fatura.
                  </p>
                  <span className="text-[9px] text-on-surface-variant/60 font-mono block">Data: 18/01/2024 • Assinatura Eletrônica MD5</span>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'checklist' && (
            <>
              {/* Progress Card */}
              <div className="bg-white rounded-2xl border border-outline-variant p-5 folder-accent shadow-xs">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h3 className="font-bold text-on-surface text-base">Status da Documentação Obrigatória</h3>
                    <p className="text-xs text-on-surface-variant">Arquivos enviados e certificados por fiscais de saúde</p>
                  </div>
                  <span className="font-bold text-xs text-primary bg-primary-fixed px-2.5 py-1 rounded-md">
                    {verifiedDocsCount} de {totalDocs} documentos verificados
                  </span>
                </div>
                <div className="w-full h-3 bg-[#dee9fd] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${calculatedPercentage}%` }}
                  ></div>
                </div>

                <div className="mt-4 flex justify-between items-center bg-gray-50 p-2 rounded-lg border border-gray-200">
                  <span className="text-[11px] font-bold text-on-surface-variant">Deseja simular o envio de um arquivo avulso ou novo documento do checklist?</span>
                  <button
                    onClick={() => setShowAddDocForm(!showAddDocForm)}
                    className="px-3 py-1 bg-primary text-white text-xs font-bold rounded hover:bg-opacity-95 transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[14px]">add</span>
                    Adicionar no Checklist
                  </button>
                </div>
              </div>

              {/* Dynamic Add Document Checklist form */}
              {showAddDocForm && (
                <div className="p-4 bg-[#eff3ff] rounded-xl border border-outline-variant">
                  <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Registrar Documento do Checklist</h4>
                  <form onSubmit={handleAddDocSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder="Nome do Documento (Ex: Alvara de Funcionamento)"
                      required
                      value={newDocName}
                      onChange={(e) => setNewDocName(e.target.value)}
                      className="px-3 py-1.5 text-xs border border-outline-variant rounded-md bg-white focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                    <select
                      value={newDocType}
                      onChange={(e) => setNewDocType(e.target.value as any)}
                      className="px-3 py-1.5 text-xs border border-outline-variant rounded-md bg-white focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                      <option value="Formalização">Formalização</option>
                      <option value="Execução">Execução</option>
                      <option value="Financeiro">Financeiro</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Responsável (Ex: Dr. Fulano)"
                      required
                      value={newDocResponsable}
                      onChange={(e) => setNewDocResponsable(e.target.value)}
                      className="px-3 py-1.5 text-xs border border-outline-variant rounded-md bg-white focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                    <div className="md:col-span-3 flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowAddDocForm(false)}
                        className="px-3 py-1 text-xs border border-outline-variant rounded hover:bg-gray-100"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1 bg-primary text-white text-xs font-bold rounded hover:bg-opacity-95"
                      >
                        Adicionar
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Accordion list */}
              <div className="space-y-4">
                
                {/* 1. Formalização */}
                <div className="bg-white rounded-xl border border-outline-variant overflow-hidden shadow-xs">
                  <button
                    onClick={() => setIsFormalizacaoOpen(!isFormalizacaoOpen)}
                    className="w-full flex justify-between items-center p-4 bg-gray-50/50 hover:bg-[#eff3ff]/30 transition-colors cursor-pointer text-left focus:outline-none"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-primary font-fill" style={{ fontVariationSettings: "'FILL' 1" }}>
                        description
                      </span>
                      <h4 className="font-black text-on-surface text-sm sm:text-base">1. Fase de Formalização</h4>
                      <span className="px-2 py-0.5 rounded bg-green-100 text-green-700 text-[9px] font-black tracking-wide uppercase">
                        {(formalizacaoDocs.every(d => d.status === 'VERIFICADO') && formalizacaoDocs.length > 0) ? 'CONCLUÍDO' : 'EM EXECUÇÃO'}
                      </span>
                    </div>
                    <span className="material-symbols-outlined font-bold text-on-surface-variant transition-transform duration-200">
                      {isFormalizacaoOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isFormalizacaoOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="p-4 border-t border-[#dfbec6]/30 bg-white overflow-hidden"
                      >
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-left text-xs sm:text-sm">
                            <thead>
                              <tr className="text-on-surface-variant/70 font-bold uppercase tracking-wider text-[10px] border-b border-outline-variant/50">
                                <th className="py-2.5 px-2">Documento</th>
                                <th className="py-2.5 px-2">Status</th>
                                <th className="py-2.5 px-2">Registrado em</th>
                                <th className="py-2.5 px-2">Responsável</th>
                                <th className="py-2.5 px-2 text-right">Ação</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                              {formalizacaoDocs.length === 0 ? (
                                <tr>
                                  <td colSpan={5} className="text-center py-4 text-on-surface-variant/50 text-xs text-[#584147]">Nenhum documento nesta etapa.</td>
                                </tr>
                              ) : (
                                formalizacaoDocs.map((doc) => (
                                  <tr key={doc.id} className="hover:bg-neutral-50/70 transition-colors">
                                    <td className="py-3 px-2 font-bold text-on-surface">{doc.name}</td>
                                    <td className="py-3 px-2">
                                      <span
                                        onClick={() => handleToggleVerify(doc.id, doc.status)}
                                        className={`inline-flex items-center px-2 py-0.5 rounded-md font-bold text-[10px] cursor-pointer hover:opacity-85 ${
                                          doc.status === 'VERIFICADO'
                                            ? 'bg-green-100 text-green-800'
                                            : doc.status === 'DILIGENCIADO'
                                            ? 'bg-red-100 text-red-800'
                                            : 'bg-yellow-100 text-yellow-800'
                                        }`}
                                        title="Clique para alternar verificação"
                                      >
                                        <span className="material-symbols-outlined text-[13px] mr-1">
                                          {doc.status === 'VERIFICADO' ? 'check_circle' : 'pending'}
                                        </span>
                                        {doc.status}
                                      </span>
                                    </td>
                                    <td className="py-3 px-2 text-on-surface-variant/80 font-medium text-xs">{doc.date}</td>
                                    <td className="py-3 px-2 text-on-surface-variant/80 font-medium text-xs">{doc.responsable}</td>
                                    <td className="py-3 px-2 text-right">
                                      <div className="flex justify-end gap-1.5">
                                        {doc.status !== 'VERIFICADO' && (
                                          <button
                                            onClick={() => handleUploadClick(doc.id, doc.name)}
                                            className="p-1 hover:text-primary transition-colors text-on-surface-variant rounded hover:bg-neutral-100 material-symbols-outlined text-[18px]"
                                            title="Upload File"
                                          >
                                            upload
                                          </button>
                                        )}
                                        <button
                                          onClick={() => alert(`Visualizando metadados eletrônicos para o documento "${doc.name}"`)}
                                          className="p-1 hover:text-primary transition-colors text-on-surface-variant rounded hover:bg-neutral-100 material-symbols-outlined text-[18px]"
                                          title="Inspecionar"
                                        >
                                          visibility
                                        </button>
                                        <button
                                          onClick={() => handleToggleVerify(doc.id, doc.status)}
                                          className="p-1 hover:text-primary transition-colors text-on-surface-variant rounded hover:bg-neutral-100 material-symbols-outlined text-[18px]"
                                          title="Atualizar Status"
                                        >
                                          refresh
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                ))
                              )}
                            </tbody>
                          </table>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* 2. Execução */}
                <div className="bg-white rounded-xl border border-outline-variant overflow-hidden shadow-xs">
                  <button
                    onClick={() => setIsExecucaoOpen(!isExecucaoOpen)}
                    className="w-full flex justify-between items-center p-4 bg-gray-50/50 hover:bg-[#eff3ff]/30 transition-colors cursor-pointer text-left focus:outline-none"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-primary">
                        engineering
                      </span>
                      <h4 className="font-black text-on-surface text-sm sm:text-base">2. Fase de Execução</h4>
                      <span className="px-2 py-0.5 rounded bg-yellow-100 text-yellow-700 text-[9px] font-black tracking-wide uppercase">
                        {execucaoDocs.some(d => d.status === 'PENDENTE' || d.status === 'DILIGENCIADO') ? 'EM ANÁLISE' : 'CONCLUÍDO'}
                      </span>
                    </div>
                    <span className="material-symbols-outlined font-bold text-on-surface-variant transition-transform duration-200">
                      {isExecucaoOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExecucaoOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="p-4 border-t border-[#dfbec6]/30 bg-white overflow-hidden"
                      >
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-left text-xs sm:text-sm">
                            <thead>
                              <tr className="text-on-surface-variant/70 font-bold uppercase tracking-wider text-[10px] border-b border-outline-variant/50">
                                <th className="py-2.5 px-2">Documento</th>
                                <th className="py-2.5 px-2">Status</th>
                                <th className="py-2.5 px-2">Registrado em</th>
                                <th className="py-2.5 px-2">Responsável</th>
                                <th className="py-2.5 px-2 text-right">Ação</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                              {execucaoDocs.length === 0 ? (
                                <tr>
                                  <td colSpan={5} className="text-center py-4 text-on-surface-variant/50 text-xs text-[#584147]">Nenhum arquivo nesta etapa.</td>
                                </tr>
                              ) : (
                                execucaoDocs.map((doc) => (
                                  <tr key={doc.id} className="hover:bg-neutral-50/70 transition-colors">
                                    <td className="py-3 px-2 font-bold text-on-surface">{doc.name}</td>
                                    <td className="py-3 px-2">
                                      <span
                                        onClick={() => handleToggleVerify(doc.id, doc.status)}
                                        className={`inline-flex items-center px-2.5 py-0.5 rounded-lg font-bold text-[10px] cursor-pointer hover:opacity-85 ${
                                          doc.status === 'VERIFICADO'
                                            ? 'bg-green-100 text-green-800'
                                            : doc.status === 'DILIGENCIADO'
                                            ? 'bg-red-100 text-red-800'
                                            : 'bg-yellow-100 text-yellow-800'
                                        }`}
                                        title="Clique para alternar"
                                      >
                                        <span className="material-symbols-outlined text-[13px] mr-1">
                                          {doc.status === 'VERIFICADO' ? 'check_circle' : doc.status === 'DILIGENCIADO' ? 'error' : 'pending'}
                                        </span>
                                        {doc.status}
                                      </span>
                                    </td>
                                    <td className="py-3 px-2 text-on-surface-variant/80 font-medium text-xs">{doc.date}</td>
                                    <td className="py-3 px-2 text-on-surface-variant/80 font-medium text-xs">{doc.responsable}</td>
                                    <td className="py-3 px-2 text-right">
                                      <div className="flex justify-end gap-1.5">
                                        {doc.status !== 'VERIFICADO' && (
                                          <button
                                            onClick={() => handleUploadClick(doc.id, doc.name)}
                                            className="p-1 text-primary hover:text-opacity-80 transition-colors rounded hover:bg-neutral-50 material-symbols-outlined text-[18px]"
                                            title="Anexar comprovante de execução"
                                          >
                                            upload
                                          </button>
                                        )}
                                        <button
                                          onClick={() => alert(`Abrindo visualizador oficial do Diário/Relatório: "${doc.name}"`)}
                                          className="p-1 hover:text-primary transition-colors text-on-surface-variant rounded hover:bg-neutral-100 material-symbols-outlined text-[18px]"
                                          title="Ler Arquivo"
                                        >
                                          visibility
                                        </button>
                                        {doc.status === 'DILIGENCIADO' && (
                                          <button
                                            onClick={() => {
                                              const solve = confirm('Deseja regularizar a diligência técnica deste relatório fotográfico?');
                                              if (solve) {
                                                onUpdateDocumentStatus(covenant.id, doc.id, 'VERIFICADO');
                                              }
                                            }}
                                            className="p-1 text-primary hover:opacity-80 transition-opacity material-symbols-outlined text-[18px]"
                                            title="Regularizar diligência técnica"
                                          >
                                            published_with_changes
                                          </button>
                                        )}
                                      </div>
                                    </td>
                                  </tr>
                                ))
                              )}
                            </tbody>
                          </table>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* 3. Financeiro */}
                <div className="bg-white rounded-xl border border-outline-variant overflow-hidden shadow-xs">
                  <button
                    onClick={() => setIsFinanceiroOpen(!isFinanceiroOpen)}
                    className="w-full flex justify-between items-center p-4 bg-gray-50/50 hover:bg-[#eff3ff]/30 transition-colors cursor-pointer text-left focus:outline-none"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-primary">
                        account_balance_wallet
                      </span>
                      <h4 className="font-black text-on-surface text-sm sm:text-base">3. Fase de Prestação de Contas (Financeiro)</h4>
                      <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant text-[9px] font-black tracking-wide uppercase">
                        {financeiroDocs.length === 0 ? 'AGUARDANDO' : 'PRESTANDO CONTAS'}
                      </span>
                    </div>
                    <span className="material-symbols-outlined font-bold text-on-surface-variant transition-transform duration-200">
                      {isFinanceiroOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isFinanceiroOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="p-6 border-t border-[#dfbec6]/30 bg-white overflow-hidden"
                      >
                        {financeiroDocs.length === 0 ? (
                          <div className="p-8 text-center space-y-2">
                            <span className="material-symbols-outlined text-4xl text-outline-variant font-black">folder_zip</span>
                            <p className="font-bold text-sm text-on-surface-variant">Liberação aguardando conclusão da fase de execução.</p>
                            <p className="text-[11px] text-on-surface-variant/70">Comprove 100% da fase 2 para habilitar as chaves de empenho e pagamentos de faturas.</p>
                          </div>
                        ) : (
                          <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left text-xs sm:text-sm">
                              <thead>
                                <tr className="text-on-surface-variant/70 font-bold uppercase tracking-wider text-[10px] border-b border-outline-variant/50">
                                  <th className="py-2.5 px-2">Documento de Contrapartidas</th>
                                  <th className="py-2.5 px-2">Status</th>
                                  <th className="py-2.5 px-2">Data</th>
                                  <th className="py-2.5 px-2">Responsável</th>
                                  <th className="py-2.5 px-2 text-right">Ações</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-100">
                                {financeiroDocs.map((doc) => (
                                  <tr key={doc.id} className="hover:bg-neutral-50/70 transition-colors">
                                    <td className="py-3 px-2 font-bold text-on-surface">{doc.name}</td>
                                    <td className="py-3 px-2">
                                      <span 
                                        onClick={() => handleToggleVerify(doc.id, doc.status)}
                                        className="inline-flex items-center px-2 py-0.5 bg-green-100 text-green-800 rounded font-bold text-[10px] cursor-pointer"
                                      >
                                        <span className="material-symbols-outlined text-[13px] mr-1">check_circle</span>
                                        {doc.status}
                                      </span>
                                    </td>
                                    <td className="py-3 px-2 text-on-surface-variant/80 font-medium text-xs">{doc.date}</td>
                                    <td className="py-3 px-2 text-on-surface-variant/80 font-medium text-xs">{doc.responsable}</td>
                                    <td className="py-3 px-2 text-right">
                                      <button 
                                        onClick={() => alert(`Análise do documento financeiro: ${doc.name}`)}
                                        className="p-1 hover:text-primary transition-colors rounded hover:bg-neutral-50 material-symbols-outlined text-[18px]"
                                      >
                                        visibility
                                      </button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            </>
          )}

        </div>

        {/* Sidebar Info Cards - desktop placement right, mobile stacked */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          
          {/* Institutional Card ("Gestão Institucional") */}
          <div className="bg-white rounded-2xl border border-outline-variant shadow-xs p-5">
            <h4 className="text-sm font-extrabold text-on-surface uppercase tracking-wider mb-4 border-b border-[#dfbec6]/20 pb-2">
              Gestão Institucional
            </h4>
            
            <div className="space-y-4">
              {/* Concedente */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary shrink-0 shadow-xs">
                  <span className="material-symbols-outlined">corporate_fare</span>
                </div>
                <div>
                  <p className="text-[10px] font-black text-on-surface-variant/70 uppercase tracking-wider">Concedente</p>
                  <p className="text-xs font-bold text-on-surface leading-tight mt-0.5">{covenant.concedente}</p>
                </div>
              </div>

              {/* Convenente */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary-container/20 flex items-center justify-center text-secondary shrink-0 shadow-xs">
                  <span className="material-symbols-outlined">domain</span>
                </div>
                <div>
                  <p className="text-[10px] font-black text-on-surface-variant/70 uppercase tracking-wider">Convenente (Proponente)</p>
                  <p className="text-xs font-bold text-on-surface leading-tight mt-0.5">{covenant.convenente}</p>
                </div>
              </div>

              {/* Technical Team */}
              <div className="pt-4 border-t border-outline-variant mt-4">
                <p className="text-[10px] font-black text-on-surface-variant/70 uppercase tracking-wider mb-2">Equipe Técnica Autorizada</p>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {covenant.team.map((member, i) => (
                      <img
                        key={i}
                        alt={member.name}
                        title={`${member.name} - ${member.role}`}
                        className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm cursor-pointer hover:z-10 transition-transform hover:scale-105"
                        src={member.avatarUrl}
                      />
                    ))}
                    <div className="w-8 h-8 rounded-full bg-[#dee9fd] border-2 border-white flex items-center justify-center text-[10px] font-black text-primary shadow-sm hover:scale-105 cursor-pointer">
                      +5
                    </div>
                  </div>
                  <span className="text-[10px] text-on-surface-variant/80 font-bold ml-1">Fiscais ativos</span>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Report Action Banner */}
          <div className="bg-gradient-to-br from-primary to-[#7a3d55] p-5 rounded-2xl text-white shadow-md relative overflow-hidden group">
            <div className="absolute -right-5 -bottom-5 opacity-10 group-hover:scale-110 transition-transform duration-500 pointer-events-none">
              <span className="material-symbols-outlined text-[100px]">quick_reference_all</span>
            </div>
            <h4 className="text-sm font-extrabold tracking-wider uppercase mb-2">Relatório de Desempenho</h4>
            <p className="text-xs text-white/90 leading-normal mb-5 font-semibold">
              Gere agora o caderno de prestação de contas consolidado em PDF com logs eletrônicos.
            </p>
            <button
              onClick={handleExportPDF}
              disabled={isPdfExporting}
              className="w-full bg-white text-primary hover:bg-opacity-95 text-xs py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer shadow-sm disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-[16px] animate-pulse">
                {isPdfExporting ? 'sync' : 'file_download'}
              </span>
              {isPdfExporting ? 'Gerando Relatório...' : 'Exportar Ficha Completa (PDF)'}
            </button>
          </div>

          {/* Alerts Card */}
          {covenant.criticalAlert && (
            <div className="bg-white rounded-2xl border border-outline-variant shadow-xs p-5 animate-bounce">
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-error font-bold">warning</span>
                <h4 className="text-xs font-black text-on-surface uppercase tracking-wider">Pendências Críticas</h4>
              </div>
              <ul className="space-y-3">
                <li className="p-3 rounded-xl bg-error-container/20 border-l-4 border-error">
                  <p className="text-xs font-bold text-on-error-container">Alerta Administrativo</p>
                  <p className="text-[11px] text-on-surface-variant/90 leading-tight mt-1">
                    {covenant.criticalAlert}
                  </p>
                </li>
              </ul>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
