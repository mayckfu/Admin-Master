/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Covenant, TeamMember } from '../types';
import { TEAM_MEMBERS } from '../data';

interface NewCovenantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (covenant: Covenant) => void;
}

export default function NewCovenantModal({ isOpen, onClose, onSave }: NewCovenantModalProps) {
  const [title, setTitle] = useState('');
  const [id, setId] = useState('');
  const [proponent, setProponent] = useState('');
  const [concedente, setConcedente] = useState('Secretaria Estadual de Saúde (SES-CE)');
  const [convenente, setConvenente] = useState('');
  const [value, setValue] = useState('');
  const [vigencia, setVigencia] = useState('2024-12-31');
  const [status, setStatus] = useState<Covenant['status']>('EM_EXECUCAO');
  const [criticalAlert, setCriticalAlert] = useState('');

  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !id || !proponent || !value) {
      setError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const numericalValue = parseFloat(value.replace(/[^0-9.-]+/g, '')) || 0;
    if (numericalValue <= 0) {
      setError('O valor do convênio deve ser maior que zero.');
      return;
    }

    // formatting the ID if it doesn't state '#'
    const formattedId = id.startsWith('#') ? id : `#${id}`;

    // Format Date from YYYY-MM-DD to DD/MM/YYYY
    const dateParts = vigencia.split('-');
    const formattedDate = dateParts.length === 3 
      ? `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}` 
      : '31/12/2024';

    const newCovenant: Covenant = {
      id: formattedId,
      title,
      proponent,
      concedente,
      convenente: convenente || proponent,
      value: numericalValue,
      spentValue: 0,
      vigencia: formattedDate,
      status,
      completionPercentage: 0,
      documentsCheckedCount: 0,
      documentsTotalCount: 5,
      team: [TEAM_MEMBERS[2]], // Default Helen
      criticalAlert: criticalAlert.trim() ? criticalAlert : undefined,
      documents: [
        {
          id: 'doc-init-1',
          name: 'Ofício de Solicitação',
          status: 'PENDENTE',
          date: '—',
          responsable: '—',
          type: 'Formalização'
        },
        {
          id: 'doc-init-2',
          name: 'Projeto de Execução Simplificado',
          status: 'PENDENTE',
          date: '—',
          responsable: '—',
          type: 'Formalização'
        },
        {
          id: 'doc-init-3',
          name: 'Plano de Trabalho',
          status: 'PENDENTE',
          date: '—',
          responsable: '—',
          type: 'Formalização'
        }
      ]
    };

    onSave(newCovenant);
    onClose();
    // Reset form
    setTitle('');
    setId('');
    setProponent('');
    setConvenente('');
    setValue('');
    setCriticalAlert('');
    setError('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#121c2a]/50 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-outline-variant overflow-hidden z-10"
          >
            {/* Header */}
            <div className="px-lg py-md bg-[#f9f9ff] border-b border-outline-variant flex justify-between items-center">
              <div>
                <h3 className="font-headline-md text-headline-md text-primary font-bold">Novo Convênio</h3>
                <p className="text-xs text-on-surface-variant">Cadastrar novo instrumento administrativo no SIGEC Saúde</p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-full transition-colors material-symbols-outlined"
              >
                close
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-lg space-y-4 max-h-[75vh] overflow-y-auto custom-scrollbar">
              {error && (
                <div className="p-3 bg-error-container/20 border-l-4 border-error text-on-error-container text-body-md rounded-lg">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* ID */}
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                    Código/Número <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: #2024-123 ou 1234/2024"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                    Status Inicial <span className="text-primary">*</span>
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as Covenant['status'])}
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                  >
                    <option value="PLANO">Em Elaboração (Plano)</option>
                    <option value="EM_EXECUCAO">Em Execução</option>
                    <option value="EM_PRESTACAO_CONTAS">Em Prestação de Contas</option>
                    <option value="DILIGENCIA">Em Diligência</option>
                    <option value="APROVADO">Aprovado</option>
                  </select>
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                  Título do Convênio / Objetivo <span className="text-primary">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="Ex: Ampliação do Centro de Saúde da Família e Aquisição de Equipamentos de Climatização"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-outline-variant rounded-lg font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Proponent */}
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                    Proponente / Convenente <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Prefeitura Municipal de ..."
                    value={proponent}
                    onChange={(e) => setProponent(e.target.value)}
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                  />
                </div>

                {/* Concedente */}
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                    Concedente
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Secretaria Estadual de Saúde"
                    value={concedente}
                    onChange={(e) => setConcedente(e.target.value)}
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Value */}
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                    Valor Pactuado (R$) <span className="text-primary">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min="0.01"
                    step="0.01"
                    placeholder="Ex: 500000.00"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                  />
                </div>

                {/* Vigência Date */}
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                    Vigência (Vencimento) <span className="text-primary">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={vigencia}
                    onChange={(e) => setVigencia(e.target.value)}
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                  />
                </div>
              </div>

              {/* Critical Alert */}
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                  Pendência Crítica Inicial (Opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ex: Certidão Negativa Vencida ou Plano s/ assinatura..."
                  value={criticalAlert}
                  onChange={(e) => setCriticalAlert(e.target.value)}
                  className="w-full px-3 py-2 border border-outline-variant rounded-lg font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                />
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-outline-variant flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 border border-outline-variant text-[#584147] hover:bg-[#eff3ff] rounded-lg font-bold font-body-md transition-all active:scale-95 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-primary hover:bg-opacity-90 text-white rounded-lg font-bold font-body-md transition-all active:scale-95 flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <span className="material-symbols-outlined text-[18px]">save</span>
                  Salvar Convênio
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
