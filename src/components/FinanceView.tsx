/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Covenant } from '../types';

interface FinanceViewProps {
  covenants: Covenant[];
  selectedYear: number;
}

interface Transaction {
  id: string;
  covenantId: string;
  date: string;
  description: string;
  category: string;
  type: 'CREDITO' | 'DEBITO';
  value: number;
  responsável: string;
}

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'TX-4921',
    covenantId: '#8892/2023',
    date: '10/01/2024',
    description: 'Crédito de Primeira Parcela Estadual (SES-CE)',
    category: 'Repasse Estadual',
    type: 'CREDITO',
    value: 500000,
    responsável: 'Tesouraria Estadual',
  },
  {
    id: 'TX-4922',
    covenantId: '#8892/2023',
    date: '15/01/2024',
    description: 'Crédito de Contrapartida Municipal Proporcional',
    category: 'Contrapartida',
    type: 'CREDITO',
    value: 125000,
    responsável: 'Sec. Finanças Sobral',
  },
  {
    id: 'TX-5002',
    covenantId: '#8892/2023',
    date: '14/02/2024',
    description: 'Pagamento de Nota Fiscal Executiva de Obras Etapa 01',
    category: 'Investimento em Infraestrutura',
    type: 'DEBITO',
    value: 350000,
    responsável: 'Fiscal Roberto G.',
  },
  {
    id: 'TX-5110',
    covenantId: '#2024-001',
    date: '18/02/2024',
    description: 'Repasse Parcial para Fundo de Aquisição Ambulâncias',
    category: 'Equipamentos',
    type: 'CREDITO',
    value: 1000000,
    responsável: 'FNS - Fundo Nacional',
  },
  {
    id: 'TX-5221',
    covenantId: '#8892/2023',
    date: '02/03/2024',
    description: 'Pagamento Nota Fiscal Equipamentos Monitores Cardíacos Nordeste',
    category: 'Equipamentos Médicos',
    type: 'DEBITO',
    value: 180000,
    responsável: 'Adm. Jonas Costa',
  },
];

export default function FinanceView({ covenants, selectedYear }: FinanceViewProps) {
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [formCovenantId, setFormCovenantId] = useState(covenants[0]?.id || '#8892/2023');
  const [formDescription, setFormDescription] = useState('');
  const [formCategory, setFormCategory] = useState('Investimento em Infraestrutura');
  const [formType, setFormType] = useState<'CREDITO' | 'DEBITO'>('DEBITO');
  const [formValue, setFormValue] = useState('');
  const [formResponsavel, setFormResponsavel] = useState('Dra. Helena Souza');

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(val);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const monetaryVal = parseFloat(formValue) || 0;
    if (monetaryVal <= 0) {
      alert('Informe um valor de lançamento financeiro válido maior do que R$ 0,00.');
      return;
    }

    const newTx: Transaction = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      covenantId: formCovenantId,
      date: new Date().toLocaleDateString('pt-BR'),
      description: formDescription,
      category: formCategory,
      type: formType,
      value: monetaryVal,
      responsável: formResponsavel,
    };

    setTransactions([newTx, ...transactions]);
    setShowAddForm(false);
    setFormDescription('');
    setFormValue('');
    alert('Lançamento fiscal contabilizado no razão geral e integrado com sucesso!');
  };

  const totalCreditos = transactions
    .filter((t) => t.type === 'CREDITO')
    .reduce((s, t) => s + t.value, 0);

  const totalDebitos = transactions
    .filter((t) => t.type === 'DEBITO')
    .reduce((s, t) => s + t.value, 0);

  const totalSaldoDisponivel = totalCreditos - totalDebitos;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-headline-lg text-3xl font-extrabold text-[#121c2a] tracking-tight">
            Transações e Razão Contábil
          </h2>
          <p className="font-body-lg text-on-surface-variant leading-relaxed text-sm">
            Auditoria financeira de despesas pagas, contrapartidas e repasses estaduais de saúde ({selectedYear}).
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="px-5 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-opacity-90 active:scale-95 transition-all flex items-center gap-2 shadow-md cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">add_link</span>
          Lançar Despesa / Crédito
        </button>
      </div>

      {/* Grid Cards of Consolidated Finance summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl border border-outline-variant p-5 shadow-xs folder-accent">
          <p className="text-xs font-bold text-on-surface-variant/70 uppercase">Recursos Recebidos (Créditos)</p>
          <p className="text-2xl font-black text-green-600 mt-2">{formatCurrency(totalCreditos)}</p>
          <div className="mt-3 text-[10px] text-on-surface-variant/60 font-semibold">
            Insumos estaduais, federais e contrapartidas em conta vinculada
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl border border-outline-variant p-5 shadow-xs folder-accent-purple">
          <p className="text-xs font-bold text-on-surface-variant/70 uppercase">Recursos Liquidados (Débitos)</p>
          <p className="text-2xl font-black text-[#af195f] mt-2">{formatCurrency(totalDebitos)}</p>
          <div className="mt-3 text-[10px] text-on-surface-variant/60 font-semibold">
            Notas fiscais, empreiteiras e faturas devidamente certificadas
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-[#f9f9ff] to-[#eff3ff]/55 p-5 shadow-sm">
          <p className="text-xs font-black text-[#af195f] uppercase">Saldo Bancário Consolidado</p>
          <p className="text-3xl font-black text-primary mt-2">{formatCurrency(totalSaldoDisponivel)}</p>
          <div className="mt-3 text-[11px] font-bold text-primary flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
            Vinculado às portarias de saúde pública
          </div>
        </div>
      </div>

      {/* Accounting Ledgers list */}
      <div className="bg-white rounded-2xl border border-outline-variant shadow-xs overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-outline-variant flex justify-between items-center">
          <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider">
            Razão Geral de Saúde (Histórico de Lançamentos)
          </h3>
          <span className="px-3 py-1 bg-primary/10 text-primary rounded text-xs font-bold">
            {transactions.length} lançamentos contabilizados
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="bg-[#eff3ff] text-on-surface-variant font-label-sm text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3 border-b border-outline-variant">ID Lançamento</th>
                <th className="px-6 py-3 border-b border-outline-variant">Covenant / Convênio</th>
                <th className="px-6 py-3 border-b border-outline-variant">Histórico / Descrição</th>
                <th className="px-6 py-3 border-b border-outline-variant">Categoria de Custos</th>
                <th className="px-6 py-3 border-b border-outline-variant">Natureza</th>
                <th className="px-6 py-3 border-b border-outline-variant">Valor Fiscal</th>
                <th className="px-6 py-3 border-b border-outline-variant">Operador</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/35 text-xs sm:text-sm text-on-surface text-left">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-neutral-50/70 transition-colors">
                  <td className="px-6 py-4 font-mono font-bold text-on-surface-variant">{tx.id}</td>
                  <td className="px-6 py-4 font-extrabold text-xs text-primary">{tx.covenantId}</td>
                  <td className="px-6 py-4 font-bold text-on-surface">{tx.description}</td>
                  <td className="px-6 py-4 text-xs font-semibold text-on-surface-variant/80">
                    {tx.category}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded font-black text-[9px] ${
                        tx.type === 'CREDITO'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-[#ba1a1a]'
                      }`}
                    >
                      {tx.type === 'CREDITO' ? 'CRÉDITO' : 'DÉBITO'}
                    </span>
                  </td>
                  <td
                    className={`px-6 py-4 font-bold ${
                      tx.type === 'CREDITO' ? 'text-green-600' : 'text-[#ba1a1a]'
                    }`}
                  >
                    {tx.type === 'CREDITO' ? '+' : '-'} {formatCurrency(tx.value)}
                  </td>
                  <td className="px-6 py-4 text-xs font-semibold text-on-surface-variant/80">
                    {tx.responsável}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Transaction form wrapper */}
      <AnimatePresence>
        {showAddForm && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddForm(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative w-full max-w-md bg-white rounded-2xl border border-outline-variant shadow-lg overflow-hidden z-10 p-6"
            >
              <div className="flex justify-between items-center pb-3 border-b border-outline-variant/50 mb-4">
                <h3 className="font-bold text-sm uppercase text-primary tracking-wider">
                  Contabilizar Lançamento Fiscal
                </h3>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="p-1 text-on-surface-variant hover:text-primary material-symbols-outlined"
                >
                  close
                </button>
              </div>

              <form onSubmit={handleAddSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                    Associar ao Convênio / Registro
                  </label>
                  <select
                    value={formCovenantId}
                    onChange={(e) => setFormCovenantId(e.target.value)}
                    className="w-full text-xs bg-[#f9f9ff] border border-outline-variant rounded-lg p-2 font-bold focus:outline-none"
                  >
                    {covenants.map((cov) => (
                      <option key={cov.id} value={cov.id}>
                        {cov.id} - {cov.title.substring(0, 30)}...
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                    Histórico / Descrição Curta
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Aquisição de Lote de Insumos Hospitalares"
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    className="w-full text-xs bg-[#f9f9ff] border border-outline-variant rounded-lg p-2.5 font-semibold focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                      Natureza de Operação
                    </label>
                    <select
                      value={formType}
                      onChange={(e) => setFormType(e.target.value as any)}
                      className="w-full text-xs bg-[#f9f9ff] border border-outline-variant rounded-lg p-2 font-black focus:outline-none"
                    >
                      <option value="DEBITO">DÉBITO (Saída/Fatura)</option>
                      <option value="CREDITO">CRÉDITO (Aporte/Repasse)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                      Categoria Contábil
                    </label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full text-xs bg-[#f9f9ff] border border-outline-variant rounded-lg p-2 font-bold focus:outline-none"
                    >
                      <option value="Investimento em Infraestrutura">Obras/Reforma</option>
                      <option value="Equipamentos Médicos">Equipamentos UTI</option>
                      <option value="Repasse Estadual">Repasse SES-CE</option>
                      <option value="Contrapartida">Contrapartida Municipal</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                      Valor Financeiro (R$)
                    </label>
                    <input
                      type="number"
                      required
                      min="0.01"
                      step="0.01"
                      placeholder="Ex: 150000.00"
                      value={formValue}
                      onChange={(e) => setFormValue(e.target.value)}
                      className="w-full text-xs bg-[#f9f9ff] border border-outline-variant rounded-lg p-2.5 font-semibold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                      Assinado por (Operador)
                    </label>
                    <input
                      type="text"
                      required
                      value={formResponsavel}
                      onChange={(e) => setFormResponsavel(e.target.value)}
                      className="w-full text-xs bg-[#f9f9ff] border border-outline-variant rounded-lg p-2.5 font-semibold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-outline-variant/30 flex justify-end gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-4 py-2 border border-outline-variant rounded-lg font-bold"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-primary text-white font-bold rounded-lg hover:bg-opacity-95"
                  >
                    Lançar Transação
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
