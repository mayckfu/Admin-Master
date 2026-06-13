/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Covenant } from '../types';

interface CovenantsListViewProps {
  covenants: Covenant[];
  searchQuery: string;
  onOpenDetails: (id: string) => void;
  onOpenNewCovenant: () => void;
  onDeleteCovenant: (id: string) => void;
}

export default function CovenantsListView({
  covenants,
  searchQuery,
  onOpenDetails,
  onOpenNewCovenant,
  onDeleteCovenant,
}: CovenantsListViewProps) {
  const [statusFilter, setStatusFilter] = useState<string>('TODOS');
  const [sortBy, setSortBy] = useState<'value-desc' | 'value-asc' | 'progress-desc' | 'title'>('title');

  // Filter covenants by both top search query and local status chip filter
  const filtered = covenants.filter((cov) => {
    const matchesSearch = searchQuery
      ? cov.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cov.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cov.proponent.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    if (statusFilter === 'TODOS') return matchesSearch;
    return matchesSearch && cov.status === statusFilter;
  });

  // Sort covenants
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'value-desc') return b.value - a.value;
    if (sortBy === 'value-asc') return a.value - b.value;
    if (sortBy === 'progress-desc') return b.completionPercentage - a.completionPercentage;
    return a.title.localeCompare(b.title);
  });

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(val);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15, scale: 0.98 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 100 } },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Title block */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-headline-lg text-3xl font-extrabold text-[#121c2a] tracking-tight">
            Painel Geral de Convênios
          </h2>
          <p className="font-body-lg text-on-surface-variant leading-relaxed text-sm">
            Consulte, filtre e analise os instrumentos de repasse e empenhos ativos na saúde do Estado do Ceará.
          </p>
        </div>
        <button
          onClick={onOpenNewCovenant}
          className="px-5 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-opacity-90 active:scale-95 transition-all flex items-center gap-2 shadow-md cursor-pointer shrink-0"
        >
          <span className="material-symbols-outlined text-[18px]">add_circle</span>
          Novo Convênio
        </button>
      </div>

      {/* Filter Chips and Sorter */}
      <div className="bg-white rounded-2xl border border-outline-variant p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xs">
        {/* Status Filters */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'TODOS', label: 'Todos os Convênios' },
            { id: 'PLANO', label: 'Elaboração' },
            { id: 'EM_EXECUCAO', label: 'Em Execução' },
            { id: 'EM_PRESTACAO_CONTAS', label: 'Prestação de Contas' },
            { id: 'DILIGENCIA', label: 'Em Diligência' },
            { id: 'APROVADO', label: 'Aprovados' },
          ].map((chip) => {
            const isActive = statusFilter === chip.id;
            return (
              <button
                key={chip.id}
                onClick={() => setStatusFilter(chip.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-primary text-white shadow-xs'
                    : 'bg-[#eff3ff] text-on-surface-variant hover:bg-[#ffd9e2]/60 hover:text-primary'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Sorting Dropdown */}
        <div className="flex items-center gap-2 self-stretch md:self-auto justify-between border-t md:border-t-0 pt-2 md:pt-0">
          <span className="text-xs font-bold text-on-surface-variant uppercase whitespace-nowrap">
            Ordenar por:
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="text-xs bg-[#f9f9ff] border border-outline-variant rounded-lg px-2.5 py-1.5 font-bold text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="title">Nome do Instrumento</option>
            <option value="value-desc">Maior Valor Pactuado</option>
            <option value="value-asc">Menor Valor Pactuado</option>
            <option value="progress-desc">Maior Progresso</option>
          </select>
        </div>
      </div>

      {/* Results grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {sorted.length === 0 ? (
          <div className="col-span-1 md:col-span-2 bg-white rounded-2xl border border-outline-variant p-12 text-center space-y-3">
            <span className="material-symbols-outlined text-5xl text-[#7e6d97]">folder_off</span>
            <h4 className="font-bold text-on-surface text-base">Nenhum convênio localizado</h4>
            <p className="text-xs text-on-surface-variant max-w-md mx-auto">
              Nenhum termo de repasse corresponde aos filtros configurados no momento. Tente expandir a busca ou limpar filtros.
            </p>
            <button
              onClick={() => {
                setStatusFilter('TODOS');
              }}
              className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-xs font-bold hover:bg-primary/20"
            >
              Limpar Filtros
            </button>
          </div>
        ) : (
          sorted.map((cov) => {
            const numDocsPending = cov.documents ? cov.documents.filter(d => d.status !== 'VERIFICADO').length : 0;
            return (
              <motion.div
                key={cov.id}
                variants={itemVariants}
                whileHover={{ y: -3, boxShadow: '0 4px 12px rgba(175, 25, 95, 0.05)' }}
                className="bg-white rounded-2xl border border-outline-variant p-5 flex flex-col justify-between relative overflow-hidden group shadow-sm"
              >
                {/* Visual indicator bar depending on progress or status */}
                <div
                  className={`absolute top-0 left-0 w-1.5 h-full ${
                    cov.status === 'DILIGENCIA'
                      ? 'bg-error'
                      : cov.status === 'EM_PRESTACAO_CONTAS'
                      ? 'bg-tertiary'
                      : cov.status === 'APROVADO'
                      ? 'bg-green-600'
                      : 'bg-primary'
                  }`}
                />

                <div className="space-y-3 pl-2">
                  <div className="flex justify-between items-start gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary-container/20 text-[#af195f] font-black text-[10px] uppercase">
                      ID: {cov.id}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase ${
                        cov.status === 'EM_EXECUCAO'
                          ? 'bg-secondary-container/30 text-secondary'
                          : cov.status === 'EM_PRESTACAO_CONTAS'
                          ? 'bg-tertiary-container/30 text-[#64557d]'
                          : cov.status === 'DILIGENCIA'
                          ? 'bg-red-100 text-[#ba1a1a]'
                          : cov.status === 'PLANO'
                          ? 'bg-slate-100 text-slate-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {cov.status === 'EM_EXECUCAO' && 'EM EXECUÇÃO'}
                      {cov.status === 'EM_PRESTACAO_CONTAS' && 'PREST. CONTAS'}
                      {cov.status === 'DILIGENCIA' && 'DILIGÊNCIA'}
                      {cov.status === 'PLANO' && 'EM PLANO'}
                      {cov.status === 'APROVADO' && 'CONCLUÍDO'}
                    </span>
                  </div>

                  <h3 className="font-bold text-on-surface text-base line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                    {cov.title}
                  </h3>

                  <div className="space-y-1.5 py-1">
                    <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                      <span className="material-symbols-outlined text-[15px]">corporate_fare</span>
                      <span className="font-semibold truncate">Proponente: <strong className="text-on-surface font-semibold">{cov.proponent}</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                      <span className="material-symbols-outlined text-[15px]">calendar_today</span>
                      <span>Vigência: <strong className="text-on-surface font-bold">{cov.vigencia}</strong></span>
                    </div>
                  </div>

                  {/* Pricing and Checklist progress bars */}
                  <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-3 mt-1">
                    <div>
                      <span className="text-[10px] font-black text-on-surface-variant/70 uppercase">Pactuado</span>
                      <p className="font-black text-sm text-[#af195f] leading-none mt-1">
                        {formatCurrency(cov.value)}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-on-surface-variant/70 uppercase">Executado</span>
                      <p className="font-black text-sm text-on-surface leading-none mt-1">
                        {formatCurrency(cov.spentValue || cov.value * (cov.completionPercentage / 100))}
                      </p>
                    </div>
                  </div>

                  {/* Documentation Checklist Slider */}
                  <div className="space-y-1 pt-2">
                    <div className="flex justify-between items-center text-[10px] font-bold text-on-surface-variant">
                      <span>Checklist Documental ({cov.completionPercentage}%)</span>
                      <span className="text-primary font-bold">{numDocsPending} pendências</span>
                    </div>
                    <div className="w-full bg-[#dee9fd] h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          cov.status === 'DILIGENCIA' ? 'bg-error' : 'bg-primary'
                        }`}
                        style={{ width: `${cov.completionPercentage}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Footer and dynamic CTA */}
                <div className="mt-5 pt-3 border-t border-gray-100 flex justify-between items-center pl-2">
                  <div className="flex items-center gap-1.5">
                    <div className="flex -space-x-2">
                      {cov.team.slice(0, 2).map((member, idx) => (
                        <img
                          key={idx}
                          src={member.avatarUrl}
                          alt={member.name}
                          title={`${member.name} - ${member.role}`}
                          className="w-6 h-6 rounded-full border border-white object-cover"
                        />
                      ))}
                    </div>
                    <span className="text-[9px] font-bold text-on-surface-variant/70 uppercase">Responsáveis</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        if (confirm(`Deseja clonar os dados do convênio ${cov.id}?`)) {
                          alert(`Simulação de clonagem para ${cov.id} realizada.`);
                        }
                      }}
                      className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-neutral-100 rounded-lg material-symbols-outlined text-[16px]"
                      title="Clonar Instrumento"
                    >
                      content_copy
                    </button>
                    <button
                      onClick={() => onDeleteCovenant(cov.id)}
                      className="p-1.5 text-[#ba1a1a] hover:bg-neutral-100 rounded-lg material-symbols-outlined text-[16px]"
                      title="Deletar Convênio"
                    >
                      delete
                    </button>
                    <button
                      onClick={() => onOpenDetails(cov.id)}
                      className="px-3 py-1.5 bg-primary/10 text-primary font-black rounded-lg text-xs hover:bg-primary hover:text-white transition-all duration-150 cursor-pointer flex items-center gap-1"
                    >
                      <span>Gerenciar</span>
                      <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </motion.div>
    </motion.div>
  );
}
