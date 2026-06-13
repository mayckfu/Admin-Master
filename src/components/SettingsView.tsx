/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function SettingsView() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsProponents, setSmsProponents] = useState(false);
  const [legalIntegrations, setLegalIntegrations] = useState(true);
  const [activeRegional, setActiveRegional] = useState('CORES 11 - Sobral');
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSaveSettings = () => {
    setIsUpdating(true);
    setTimeout(() => {
      setIsUpdating(false);
      alert('Configurações do SIGEC Saúde atualizadas com sucesso e aplicadas a todas as superintendências estaduais!');
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h2 className="font-headline-lg text-3xl font-extrabold text-[#121c2a] tracking-tight">
          Configurações do Sistema
        </h2>
        <p className="font-body-lg text-on-surface-variant leading-relaxed text-sm">
          Gerencie permissões de usuários, canais de notificações eletrônicas de diligências e integrações governamentais.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main configs */}
        <div className="lg:col-span-2 space-y-6">
          {/* Notification channel card */}
          <div className="bg-white rounded-2xl border border-outline-variant p-6 shadow-xs space-y-4">
            <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider border-b border-gray-100 pb-2">
              Alertas e Notificações Preventivas
            </h3>

            <div className="space-y-4 pt-2">
              {/* Alert 1 */}
              <div className="flex justify-between items-start gap-4 p-3 bg-neutral-50 rounded-xl border border-outline-variant/30">
                <div className="space-y-1">
                  <p className="font-bold text-xs text-on-surface">Notificar por E-mail (Fiscais Ativos)</p>
                  <p className="text-[10px] text-on-surface-variant/75 font-semibold">
                    Enviar relatórios diários de documentos em diligência técnica diretamente aos órgãos convenentes.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEmailAlerts(!emailAlerts)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors flex items-center shrink-0 cursor-pointer ${
                    emailAlerts ? 'bg-primary justify-end' : 'bg-gray-300 justify-start'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-white shadow-md block"></span>
                </button>
              </div>

              {/* Alert 2 */}
              <div className="flex justify-between items-start gap-4 p-3 bg-neutral-50 rounded-xl border border-outline-variant/30">
                <div className="space-y-1">
                  <p className="font-bold text-xs text-on-surface">Notificar por SMS (Proponentes Municipais)</p>
                  <p className="text-[10px] text-on-surface-variant/75 font-semibold">
                    Disparar SMS de alerta imediato na ocorrência de Certidão Negativa vencida de prefeituras parceiras.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSmsProponents(!smsProponents)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors flex items-center shrink-0 cursor-pointer ${
                    smsProponents ? 'bg-primary justify-end' : 'bg-gray-300 justify-start'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-white shadow-md block"></span>
                </button>
              </div>

              {/* Alert 3 */}
              <div className="flex justify-between items-start gap-4 p-3 bg-neutral-50 rounded-xl border border-outline-variant/30">
                <div className="space-y-1">
                  <p className="font-bold text-xs text-on-surface">Integração Diário Oficial (SIAF-CE)</p>
                  <p className="text-[10px] text-on-surface-variant/75 font-semibold">
                    Cruzar dados cadastrais com o Portal de Licitações Públicas do Ceará e carimbar publicação jurídica.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLegalIntegrations(!legalIntegrations)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors flex items-center shrink-0 cursor-pointer ${
                    legalIntegrations ? 'bg-primary justify-end' : 'bg-gray-300 justify-start'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-white shadow-md block"></span>
                </button>
              </div>
            </div>
          </div>

          {/* Regional Health base configuration */}
          <div className="bg-white rounded-2xl border border-outline-variant p-6 shadow-xs space-y-4">
            <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider border-b border-gray-100 pb-2">
              Superintendência Médica Regional de Atuação
            </h3>

            <div className="space-y-3 pt-1">
              <p className="text-xs font-semibold text-on-surface-variant/80">
                Configure a superintendência de saúde de referência para restringir as listagens e fiscais vinculados.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-on-surface-variant uppercase mb-1">
                    Superintendência Ativa
                  </label>
                  <select
                    value={activeRegional}
                    onChange={(e) => setActiveRegional(e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-outline-variant rounded-lg px-2.5 py-1.5 font-bold focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="CORES 11 - Sobral">Região Sobral - CORES 11</option>
                    <option value="CORES 01 - Fortaleza Metropolitan">Região Metropolitana - CORES 01</option>
                    <option value="CORES 05 - Cariri / Crato">Região Cariri - CORES 05</option>
                    <option value="CORES 08 - Sertão Central">Região Sertão Central - CORES 08</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-on-surface-variant uppercase mb-1">
                    Nível de Assinador Eletrônico
                  </label>
                  <select className="w-full text-xs bg-slate-50 border border-outline-variant rounded-lg px-2.5 py-1.5 font-bold focus:outline-none">
                    <option value="fiscal">Perito Técnico Credenciado</option>
                    <option value="gestor">Gestor Geral de Convênios Estaduais</option>
                    <option value="auditor">Auditor do Tribunal de Contas (TCE)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleSaveSettings}
              disabled={isUpdating}
              className="px-6 py-2.5 bg-primary hover:bg-opacity-95 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-all active:scale-[0.98]"
            >
              <span className="material-symbols-outlined text-sm">
                {isUpdating ? 'sync' : 'save'}
              </span>
              {isUpdating ? 'Salvando Configurações...' : 'Salvar Alterações'}
            </button>
          </div>
        </div>

        {/* Info card team members block */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-outline-variant p-5 shadow-xs">
            <h4 className="text-xs font-extrabold text-on-surface uppercase tracking-wider mb-3">
              Licença e Identidade do Órgão
            </h4>
            <div className="space-y-3.5 text-xs text-on-surface-variant">
              <div>
                <p className="font-extrabold text-[10px] text-on-surface-variant/60 uppercase">Órgão Consultor</p>
                <p className="font-semibold text-on-surface mt-0.5">Secretaria de Saúde do Estado do Ceará</p>
              </div>

              <div>
                <p className="font-extrabold text-[10px] text-on-surface-variant/60 uppercase">Licença Ativa</p>
                <p className="font-mono text-primary font-bold">SIGEC-HEALTH-CORP-2026-X8</p>
              </div>

              <div>
                <p className="font-extrabold text-[10px] text-on-surface-variant/60 uppercase">Ambiente do Servidor</p>
                <div className="inline-flex items-center gap-1 bg-green-50 text-green-700 px-2 py-0.5 rounded font-bold text-[9px] mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 block"></span>
                  HOMOLOGADO (NUVEM DE GESTÃO - SEPLAG)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
