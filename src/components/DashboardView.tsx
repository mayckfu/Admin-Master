/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Covenant, QuickAlert } from '../types';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 22 } }
};

interface DashboardViewProps {
  covenants: Covenant[];
  alerts: QuickAlert[];
  searchQuery: string;
  onOpenDetails: (covenantId: string) => void;
  onOpenNewCovenant: () => void;
  onDeleteCovenant: (id: string) => void;
  onDismissAlert: (id: string) => void;
}

export default function DashboardView({
  covenants,
  alerts,
  searchQuery,
  onOpenDetails,
  onOpenNewCovenant,
  onDeleteCovenant,
  onDismissAlert
}: DashboardViewProps) {
  // States of hover tooltips for the charts
  const [hoveredBar, setHoveredBar] = useState<string | null>(null);
  const [hoveredLinePoint, setHoveredLinePoint] = useState<number | null>(null);

  // Filter covenants by search queries
  const filteredCovenants = covenants.filter((c) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      c.title.toLowerCase().includes(query) ||
      c.id.toLowerCase().includes(query) ||
      c.proponent.toLowerCase().includes(query) ||
      c.status.toLowerCase().includes(query)
    );
  });

  // Calculate dynamic metrics from stats database
  const totalCovenantsCount = covenants.length;
  const emExecucaoCount = covenants.filter((c) => c.status === 'EM_EXECUCAO').length;
  const emPrestacaoCount = covenants.filter((c) => c.status === 'EM_PRESTACAO_CONTAS').length;
  const emDiligenciaCount = covenants.filter((c) => c.status === 'DILIGENCIA').length;
  const emPlanoCount = covenants.filter((c) => c.status === 'PLANO').length;
  const emAprovadosCount = covenants.filter((c) => c.status === 'APROVADO').length;

  const totalValuePactuado = covenants.reduce((sum, c) => sum + c.value, 0);
  const totalValueSpent = covenants.reduce((sum, c) => sum + (c.spentValue || c.value * (c.completionPercentage / 100)), 0);
  const overallPercentage = totalValuePactuado > 0 ? Math.round((totalValueSpent / totalValuePactuado) * 100) : 0;

  // Formatting helper for currency
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(val);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Page Title & Greeting */}
      <motion.div variants={itemVariants}>
        <h2 className="font-headline-lg text-3xl font-extrabold text-[#121c2a] tracking-tight">Dashboard</h2>
        <p className="font-body-lg text-on-surface-variant leading-relaxed">
          Bem-vinda de volta, Dra. Helena. Aqui está o resumo da gestão de saúde hoje.
        </p>
      </motion.div>

      {/* KPI Cards Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* KPI 1 */}
        <div className="glass-card p-5 rounded-2xl folder-accent bg-white shadow-xs hover:shadow-md transition-shadow">
          <p className="font-label-sm text-xs font-bold text-on-surface-variant/70 uppercase tracking-wider mb-2">
            Total Convênios
          </p>
          <div className="flex items-baseline justify-between">
            <h3 className="font-headline-lg text-3xl font-black text-on-surface">{totalCovenantsCount}</h3>
            <span className="text-xs font-extrabold text-primary bg-primary-fixed px-2.5 py-1 rounded-lg">
              +12%
            </span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="glass-card p-5 rounded-2xl folder-accent bg-white shadow-xs hover:shadow-md transition-shadow">
          <p className="font-label-sm text-xs font-bold text-on-surface-variant/70 uppercase tracking-wider mb-2">
            Em Execução
          </p>
          <div className="flex items-baseline justify-between">
            <h3 className="font-headline-lg text-3xl font-black text-on-surface">{emExecucaoCount}</h3>
            <span className="material-symbols-outlined text-secondary text-2xl font-fill">update</span>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="glass-card p-5 rounded-2xl folder-accent bg-white shadow-xs hover:shadow-md transition-shadow">
          <p className="font-label-sm text-xs font-bold text-on-surface-variant/70 uppercase tracking-wider mb-2">
            Em Prestação de Contas
          </p>
          <div className="flex items-baseline justify-between">
            <h3 className="font-headline-lg text-3xl font-black text-on-surface">{emPrestacaoCount}</h3>
            <span className="material-symbols-outlined text-[#7e6d97] text-2xl">description</span>
          </div>
        </div>

        {/* KPI 4 (Critical Alert) */}
        <div className="bg-error-container border border-error/10 p-5 rounded-2xl shadow-xs hover:shadow-md transition-shadow">
          <p className="font-label-sm text-xs font-bold text-on-error-container uppercase tracking-wider mb-2">
            Em Diligência
          </p>
          <div className="flex items-baseline justify-between">
            <h3 className="font-headline-lg text-3xl font-black text-error">{emDiligenciaCount}</h3>
            <span className="material-symbols-outlined text-error text-2xl animate-pulse">warning</span>
          </div>
        </div>
      </motion.div>

      {/* Financial Summary and Shortcuts Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Large Currency Card */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl bg-white shadow-xs flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">
              VALOR TOTAL PACTUADO (ATIVO)
            </p>
            <h2 className="font-display-lg text-[#af195f] text-4xl font-black tracking-tight">
              {formatCurrency(totalValuePactuado)}
            </h2>
          </div>
          <div className="mt-6">
            <div className="flex justify-between items-end mb-2">
              <p className="text-xs font-semibold text-on-surface-variant">Valor Executado (Pago)</p>
              <p className="text-sm font-bold text-on-surface">
                {formatCurrency(totalValueSpent)} <span className="text-primary">({overallPercentage}%)</span>
              </p>
            </div>
            <div className="w-full bg-[#dee9fd] h-3.5 rounded-full overflow-hidden">
              <div 
                className="bg-primary h-full rounded-full transition-all duration-500" 
                style={{ width: `${overallPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Quick Actions Shortcuts */}
        <div className="glass-card p-6 rounded-2xl bg-white shadow-xs">
          <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider mb-4">
            Atalhos Rápidos
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={onOpenNewCovenant}
              className="flex flex-col items-center justify-center p-3 rounded-xl bg-[#eff3ff] hover:bg-[#ffd9e2] border border-[#dfbec6]/40 text-[#af195f] hover:text-primary transition-all active:scale-95 duration-100 cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl mb-1">add_circle</span>
              <span className="text-[10px] font-bold uppercase tracking-wider">Novo Convênio</span>
            </button>
            <button 
              onClick={() => alert('Para anexar um documento, selecione um convênio abaixo na tabela.')}
              className="flex flex-col items-center justify-center p-3 rounded-xl bg-[#eff3ff] hover:bg-[#ffd9e2] border border-[#dfbec6]/40 text-[#af195f] hover:text-primary transition-all active:scale-95 duration-100 cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl mb-1">upload_file</span>
              <span className="text-[10px] font-bold uppercase tracking-wider">Anexar Doc</span>
            </button>
            <button 
              onClick={() => alert('Lançamento financeiro indisponível nesta demonstração.')}
              className="flex flex-col items-center justify-center p-3 rounded-xl bg-[#eff3ff] hover:bg-[#ffd9e2] border border-[#dfbec6]/40 text-[#af195f] hover:text-primary transition-all active:scale-95 duration-100 cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl mb-1">receipt_long</span>
              <span className="text-[10px] font-bold uppercase tracking-wider">Lançar Despesa</span>
            </button>
            <button 
              onClick={() => alert('Abra um convênio em diligência ou pendência para verificar checklists.')}
              className="flex flex-col items-center justify-center p-3 rounded-xl bg-[#eff3ff] hover:bg-[#ffd9e2] border border-[#dfbec6]/40 text-[#af195f] hover:text-primary transition-all active:scale-95 duration-100 cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl mb-1">checklist</span>
              <span className="text-[10px] font-bold uppercase tracking-wider">Abrir Checklist</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Visual Analytics Rows */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Chart 1: Bar Chart Visual */}
        <div className="xl:col-span-4 glass-card p-6 rounded-2xl bg-white shadow-xs">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider">
              Convênios por Etapa
            </h3>
            {hoveredBar && (
              <span className="text-xs bg-primary-fixed text-primary px-2 py-0.5 rounded-lg font-bold">
                {hoveredBar}
              </span>
            )}
          </div>
          <div className="h-56 flex items-end justify-between px-3 pt-6 pb-2">
            {[
              { label: 'Plano', count: emPlanoCount, color: 'bg-secondary-container', name: 'Em Elaboração' },
              { label: 'Exec', count: emExecucaoCount, color: 'bg-primary-container', name: 'Em Execução' },
              { label: 'Prest', count: emPrestacaoCount, color: 'bg-tertiary-container', name: 'Prestação de Contas' },
              { label: 'Dilig', count: emDiligenciaCount, color: 'bg-error opacity-60', name: 'Em Diligência' },
              { label: 'Aprov', count: emAprovadosCount, color: 'bg-secondary', name: 'Aprovado Final' }
            ].map((bar) => {
              // Calculate percentual height relative to max item to look great
              const maxItem = Math.max(emPlanoCount, emExecucaoCount, emPrestacaoCount, emDiligenciaCount, emAprovadosCount, 1);
              const heightPercent = bar.count > 0 ? (bar.count / maxItem) * 80 + 10 : 8;

              return (
                <div 
                  key={bar.label} 
                  className="flex flex-col items-center gap-2 w-10 group cursor-pointer"
                  onMouseEnter={() => setHoveredBar(`${bar.name}: ${bar.count}`)}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  <div className="w-full relative flex justify-center items-end">
                    {/* Tooltip popover */}
                    <div className="absolute -top-7 scale-0 group-hover:scale-100 transition-all bg-on-surface text-white text-[10px] py-1 px-1.5 rounded-md font-bold whitespace-nowrap pointer-events-none shadow-md z-10">
                      {bar.count} convênios
                    </div>
                    {/* The bar */}
                    <div 
                      className={`${bar.color} w-7 sm:w-8 rounded-t-lg transition-all duration-500 group-hover:brightness-95`}
                      style={{ height: `${heightPercent}px` }}
                    />
                  </div>
                  <span className="text-[10px] text-on-surface-variant font-extrabold uppercase mt-1">
                    {bar.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart 2: Financial Line Chart Visual */}
        <div className="xl:col-span-5 glass-card p-6 rounded-2xl bg-white shadow-xs relative overflow-hidden">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-sm font-extrabold text-[#121c2a] uppercase tracking-wider">
              Execução Financeira Mensal (Milhares)
            </h3>
            <div className="flex items-center gap-3 text-[10px] font-bold">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-primary inline-block"></span>Pactuado</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-secondary inline-block opacity-40"></span>Executado</span>
            </div>
          </div>
          <div className="h-56 w-full relative pt-4">
            <svg className="w-full h-full" viewBox="0 0 400 160" preserveAspectRatio="none">
              {/* Grid Lines */}
              <line stroke="#dfbec6" strokeOpacity="0.3" strokeDasharray="4" strokeWidth="1" x1="0" x2="400" y1="30" y2="30"></line>
              <line stroke="#dfbec6" strokeOpacity="0.3" strokeDasharray="4" strokeWidth="1" x1="0" x2="400" y1="80" y2="80"></line>
              <line stroke="#dfbec6" strokeOpacity="0.3" strokeDasharray="4" strokeWidth="1" x1="0" x2="400" y1="130" y2="130"></line>

              {/* Path 1: Pactuado */}
              <polyline
                fill="none"
                stroke="#af195f"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-all duration-300"
                points="10,130 70,110 130,120 190,70 250,90 310,30 370,50"
              />

              {/* Path 2: Executado */}
              <polyline
                fill="none"
                stroke="#8a4a63"
                strokeWidth="2"
                strokeDasharray="3"
                strokeOpacity="0.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-all duration-300"
                points="10,140 70,130 130,105 190,95 250,80 310,65 370,75"
              />

              {/* Points interaction helper */}
              {[
                { x: 10, y: 130, pac: '1.2M', exec: '800k', month: 'JAN' },
                { x: 70, y: 110, pac: '1.8M', exec: '1M', month: 'MAR' },
                { x: 130, y: 120, pac: '1.5M', exec: '1.2M', month: 'MAI' },
                { x: 190, y: 70, pac: '3.1M', exec: '1.9M', month: 'JUL' },
                { x: 250, y: 90, pac: '2.5M', exec: '2.1M', month: 'SET' },
                { x: 310, y: 30, pac: '4.8M', exec: '2.9M', month: 'OUT' },
                { x: 370, y: 50, pac: '4.2M', exec: '3.2M', month: 'NOV' }
              ].map((pt, idx) => (
                <g key={idx} className="cursor-pointer group/node" onMouseEnter={() => setHoveredLinePoint(idx)} onMouseLeave={() => setHoveredLinePoint(null)}>
                  <circle cx={pt.x} cy={pt.y} r={hoveredLinePoint === idx ? 6 : 4} fill="#af195f" stroke="#ffffff" strokeWidth="1.5" />
                  {hoveredLinePoint === idx && (
                    <foreignObject x={pt.x - 40} y={pt.y - 45} width="80" height="40" className="z-10">
                      <div className="bg-slate-900 text-white rounded text-[8px] p-1 font-bold text-center block shadow-md leading-tight">
                        <span className="block">{pt.month}</span>
                        <span className="bg-primary px-1 rounded text-[7px]">P: {pt.pac}</span>
                        <span className="text-[#fdadc9] ml-1">E: {pt.exec}</span>
                      </div>
                    </foreignObject>
                  )}
                </g>
              ))}
            </svg>
            <div className="absolute bottom-0 left-0 right-0 flex justify-between px-3 text-[10px] text-on-surface-variant font-extrabold uppercase mt-2">
              <span>JAN</span>
              <span>MAR</span>
              <span>MAI</span>
              <span>JUL</span>
              <span>SET</span>
              <span>NOV</span>
            </div>
          </div>
        </div>

        {/* Alert List and Critical Errors */}
        <div className="xl:col-span-3 glass-card p-6 rounded-2xl bg-white shadow-xs">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider">
              Alertas Ativos
            </h3>
            {alerts.length > 0 && (
              <span className="bg-error text-white text-[10px] px-2 py-0.5 rounded-full font-black animate-pulse">
                {alerts.length} NOVOS
              </span>
            )}
          </div>
          
          <div className="space-y-3 max-h-[200px] overflow-y-auto custom-scrollbar pr-1">
            {alerts.length === 0 ? (
              <div className="text-center py-8">
                <span className="material-symbols-outlined text-green-500 text-3xl mb-1">check_circle</span>
                <p className="text-xs text-on-surface-variant/70 font-semibold">Tudo regularizado!</p>
              </div>
            ) : (
              alerts.map((alert) => (
                <div 
                  key={alert.id}
                  className={`flex gap-3 items-start p-2 rounded-xl border-l-4 transition-all hover:bg-neutral-50 ${
                    alert.type === 'error' 
                      ? 'border-error bg-error-container/10' 
                      : 'border-secondary bg-secondary-container/10'
                  }`}
                >
                  <span className={`material-symbols-outlined text-[18px] mt-0.5 ${
                    alert.type === 'error' ? 'text-error' : 'text-secondary'
                  }`}>
                    {alert.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-on-surface leading-tight">{alert.title}</p>
                    <p className="text-[10px] text-on-surface-variant/80 truncate">{alert.description}</p>
                  </div>
                  <button 
                    onClick={() => onDismissAlert(alert.id)}
                    className="text-on-surface-variant/40 hover:text-primary p-0.5 rounded-full material-symbols-outlined text-[14px]"
                    title="Dispensa"
                  >
                    close
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </motion.div>

      {/* Recent Covenants Table */}
      <motion.div variants={itemVariants} className="glass-card rounded-2xl bg-white shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-outline-variant flex justify-between items-center bg-[#f9f9ff]">
          <div>
            <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider">
              Convênios Cadastrados (Recentes)
            </h3>
            <p className="text-xs text-on-surface-variant">Selecione uma linha para abrir a folha do Checklist de documentos</p>
          </div>
          <span className="text-xs text-primary font-bold">
            Mostrando {filteredCovenants.length} de {covenants.length}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#eff3ff] text-on-surface-variant font-label-sm text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3 border-b border-outline-variant/65">ID / Instrumento</th>
                <th className="px-6 py-3 border-b border-outline-variant/65">Proponente</th>
                <th className="px-6 py-3 border-b border-outline-variant/65">Valor Pactuado</th>
                <th className="px-6 py-3 border-b border-outline-variant/65">Status</th>
                <th className="px-6 py-3 border-b border-outline-variant/65">Progresso Documental</th>
                <th className="px-6 py-3 border-b border-outline-variant/65 text-right w-24">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#dfbec6]/35 font-body-md text-sm text-on-surface">
              {filteredCovenants.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-on-surface-variant/70">
                    <span className="material-symbols-outlined text-4xl mb-2 text-outline-variant">folder_off</span>
                    <p className="font-semibold">Nenhum convênio encontrado na filtragem do sistema.</p>
                  </td>
                </tr>
              ) : (
                filteredCovenants.map((cov) => {
                  return (
                    <tr 
                      key={cov.id}
                      className="hover:bg-[#eff3ff]/50 transition-colors cursor-pointer group"
                      onClick={() => onOpenDetails(cov.id)}
                    >
                      {/* ID / Instrument */}
                      <td className="px-6 py-4">
                        <p className="font-bold text-primary group-hover:underline">{cov.id}</p>
                        <p className="text-[11px] text-[#584147] line-clamp-1">{cov.title}</p>
                      </td>

                      {/* Proponente */}
                      <td className="px-6 py-4 font-semibold text-xs text-on-surface-variant max-w-[200px] truncate">
                        {cov.proponent}
                      </td>

                      {/* Valor */}
                      <td className="px-6 py-4 font-bold text-on-surface">
                        {formatCurrency(cov.value)}
                      </td>

                      {/* Status badge */}
                      <td className="px-6 py-4">
                        <span 
                          className={`inline-block px-3 py-1 rounded-full text-[10px] font-black text-center ${
                            cov.status === 'EM_EXECUCAO' 
                              ? 'bg-secondary-container/30 text-secondary'
                              : cov.status === 'EM_PRESTACAO_CONTAS'
                              ? 'bg-tertiary-container/20 text-[#64557d]'
                              : cov.status === 'DILIGENCIA'
                              ? 'bg-error-container text-error'
                              : cov.status === 'PLANO'
                              ? 'bg-slate-100 text-slate-700'
                              : 'bg-green-100 text-green-700'
                          }`}
                        >
                          {cov.status === 'EM_EXECUCAO' && 'EM EXECUÇÃO'}
                          {cov.status === 'EM_PRESTACAO_CONTAS' && 'PRESTAÇÃO CONTAS'}
                          {cov.status === 'DILIGENCIA' && 'DILIGÊNCIA'}
                          {cov.status === 'PLANO' && 'EM ELABORAÇÃO'}
                          {cov.status === 'APROVADO' && 'CONCLUÍDO'}
                        </span>
                      </td>

                      {/* Progress Bar */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-[#dee9fd] h-2.5 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${
                                cov.status === 'DILIGENCIA' ? 'bg-error' : 'bg-primary'
                              }`} 
                              style={{ width: `${cov.completionPercentage}%` }}
                            ></div>
                          </div>
                          <span className="text-[11px] font-bold text-on-surface-variant min-w-[30px] text-right">
                            {cov.completionPercentage}%
                          </span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex gap-2 justify-end">
                          <button 
                            onClick={() => onOpenDetails(cov.id)}
                            className="p-1 hover:text-primary hover:bg-neutral-100 rounded transition-colors material-symbols-outlined text-[18px]"
                            title="Ver Checklist"
                          >
                            fact_check
                          </button>
                          <button 
                            onClick={() => {
                              if(confirm(`Deseja remover o convênio ${cov.id}?`)) {
                                onDeleteCovenant(cov.id);
                              }
                            }}
                            className="p-1 hover:text-error hover:bg-neutral-100 rounded transition-colors material-symbols-outlined text-[18px]"
                            title="Remover"
                          >
                            delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
