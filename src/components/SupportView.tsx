/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface FAQ {
  q: string;
  a: string;
}

const FAQS: FAQ[] = [
  {
    q: 'O que caracteriza um Convênio em situação de "Diligência"?',
    a: 'O status de Diligência é aplicado automaticamente ou indicado por fiscais de saúde (SES-CE) sempre que houver incoerência no Plano de Trabalho, falta de relatórios de medição, erros em comprovantes de contrapartidas ou certidões negativas obrigatórias vencidas. O convenente deve regularizar os arquivos no checklist para habilitar os repasses subsequentes.',
  },
  {
    q: 'Como faço para anexar documentos obrigatórios no checklist e sanar pendências?',
    a: 'Selecione o convênio aplicável na listagem, certifique-se de estar na aba de "Checklist Documental", expanda a fase documental correspondente (Formalização, Execução ou Financeiro), localize o documento pendente e clique no botão de Upload. Uma vez enviado, o status muda automaticamente para VERIFICADO após chancela eletrônica.',
  },
  {
    q: 'O que ocorre se a data de vigência expirar antes da prestação de contas?',
    a: 'Qualquer saldo de recursos não empenhados na conta específica do convênio é recolhido pelo Tesouro Estadual Ceará. Para evitar bloqueio de verbas, deve-se propor um Termo Aditivo de Prorrogação de Vigência na aba de dados gerais com antecedência mínima de 30 dias do vencimento oficial.',
  },
  {
    q: 'Como funciona a assinatura eletrônica digital e controle ICP-Brasil?',
    a: 'Todo anexo digitalizado inserido em plataforma é criptografado e validado de acordo com o certificado digital padrão ICP-Brasil dos assessores técnicos médicos das regionalizações de saúde.',
  },
];

export default function SupportView() {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleToggleFAQ = (idx: number) => {
    setOpenFAQIndex(openFAQIndex === idx ? null : idx);
  };

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessage.trim()) {
      alert('Por favor, preencha o assunto e escreva a menssagem de chamado de suporte.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Chamado de suporte aberto com sucesso! Ticket #T-' + Math.floor(1000 + Math.random() * 9000) + ' registrado na fila de atendimento TI SIGEC.');
      setTicketSubject('');
      setTicketMessage('');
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
          Suporte Técnico & Ajuda
        </h2>
        <p className="font-body-lg text-on-surface-variant leading-relaxed text-sm">
          Consulte o manual de diretrizes corporativas do SIGEC Ceará para sanear diligências ou abra um chamado técnico.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* FAQs */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl border border-outline-variant p-5 shadow-xs">
            <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
              Dúvidas e Resoluções Frequentes
            </h3>

            <div className="space-y-2.5">
              {FAQS.map((faq, idx) => {
                const isOpen = openFAQIndex === idx;
                return (
                  <div key={idx} className="border border-outline-variant/30 rounded-xl overflow-hidden bg-neutral-50/50">
                    <button
                      onClick={() => handleToggleFAQ(idx)}
                      className="w-full text-left p-3.5 flex justify-between items-center hover:bg-[#eff3ff]/50 transition-colors font-bold text-xs sm:text-sm text-on-surface focus:outline-none"
                    >
                      <span className="leading-tight">{faq.q}</span>
                      <span className="material-symbols-outlined text-primary font-bold">
                        {isOpen ? 'expand_less' : 'expand_more'}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="px-4 pb-4 border-t border-outline-variant/20 bg-white"
                        >
                          <p className="text-xs sm:text-sm text-on-surface-variant/90 leading-relaxed pt-3">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Support ticket submission */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-outline-variant p-5 shadow-xs space-y-4">
            <div>
              <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider border-b border-gray-100 pb-2">
                Abertura Eletrônica de Chamado
              </h3>
              <p className="text-[11px] text-on-surface-variant/85 mt-2 font-semibold">
                Caso encontre erros operacionais, inconsistências fiscais de prefeituras parceiras ou certidões travadas, envie um e-mail de help-desk integrado.
              </p>
            </div>

            <form onSubmit={handleTicketSubmit} className="space-y-3.5 pt-1">
              <div>
                <label className="block text-[10px] font-black text-on-surface-variant uppercase mb-1">
                  Assunto da Solicitação
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Erro ao carregar PDF de medição"
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-outline-variant rounded-lg p-2.5 font-semibold focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-on-surface-variant uppercase mb-1">
                  Detalhamento da Ocorrência
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Descreva minuciosamente o erro de sistema, incluindo código do convênio afetado se necessário."
                  value={ticketMessage}
                  onChange={(e) => setTicketMessage(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-outline-variant rounded-lg p-2.5 font-semibold focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-white font-bold py-2.5 rounded-xl hover:bg-opacity-95 text-xs transition-all active:scale-[0.98] cursor-pointer shadow-sm flex items-center justify-center gap-1"
              >
                <span className="material-symbols-outlined text-[16px]">
                  {isSubmitting ? 'sync' : 'contact_mail'}
                </span>
                {isSubmitting ? 'Enviando Chamado...' : 'Enviar para o Plantão TI'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
