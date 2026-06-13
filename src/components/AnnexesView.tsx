/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Covenant, DocumentChecklist } from '../types';

interface AnnexesViewProps {
  covenants: Covenant[];
  onUpdateDocumentStatus: (covenantId: string, docId: string, newStatus: DocumentChecklist['status']) => void;
  onAddDocument: (covenantId: string, newDoc: Omit<DocumentChecklist, 'id'>) => void;
}

export default function AnnexesView({
  covenants,
  onUpdateDocumentStatus,
  onAddDocument,
}: AnnexesViewProps) {
  const [selectedCovenantId, setSelectedCovenantId] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [localSearch, setLocalSearch] = useState('');

  // Upload modal simulator
  const [isUploading, setIsUploading] = useState(false);
  const [uploadDocName, setUploadDocName] = useState('');
  const [uploadDocType, setUploadDocType] = useState<string>('Formalização');
  const [uploadCovenantId, setUploadCovenantId] = useState(covenants[0]?.id || '');
  const [uploadResponsavel, setUploadResponsavel] = useState('Dra. Helena Souza');

  // Collect all documents across chosen covenants
  const allAnnexes: Array<{ parentCovenant: Covenant; doc: DocumentChecklist }> = [];
  covenants.forEach((cov) => {
    if (selectedCovenantId === 'ALL' || cov.id === selectedCovenantId) {
      if (cov.documents) {
        cov.documents.forEach((d) => {
          allAnnexes.push({ parentCovenant: cov, doc: d });
        });
      }
    }
  });

  // Filter annexes
  const filteredAnnexes = allAnnexes.filter(({ doc, parentCovenant }) => {
    const matchesStatus = statusFilter === 'ALL' || doc.status === statusFilter;
    const matchesSearch = localSearch
      ? doc.name.toLowerCase().includes(localSearch.toLowerCase()) ||
        parentCovenant.title.toLowerCase().includes(localSearch.toLowerCase()) ||
        doc.responsable.toLowerCase().includes(localSearch.toLowerCase())
      : true;
    return matchesStatus && matchesSearch;
  });

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadDocName.trim()) {
      alert('Por favor, informe o nome do documento.');
      return;
    }

    onAddDocument(uploadCovenantId, {
      name: uploadDocName,
      status: 'VERIFICADO', // Automatically set verified because they just "uploaded" the physical file
      date: new Date().toLocaleDateString('pt-BR'),
      responsable: uploadResponsavel,
      type: uploadDocType,
    });

    alert(`Sucesso! Documento "${uploadDocName}" anexado eletronicamente e enviado para chancela jurídica.`);
    setUploadDocName('');
    setIsUploading(false);
  };

  const handleDownloadFile = (name: string) => {
    alert(`Iniciando download seguro do arquivo eletrônico com assinatura digital para: "${name}.pdf"`);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 },
  };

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
            Anexos e Documentos de Saúde
          </h2>
          <p className="font-body-lg text-on-surface-variant leading-relaxed text-sm">
            Central de Custódia Digital do SIGEC Saúde. Acesse portarias, medições de obra e notas fiscais.
          </p>
        </div>
        <button
          onClick={() => setIsUploading(true)}
          className="px-5 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-opacity-90 active:scale-95 transition-all flex items-center gap-2 shadow-md cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">cloud_upload</span>
          Anexar Novo Arquivo
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white rounded-2xl border border-outline-variant p-5 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search input */}
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
            search
          </span>
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-outline-variant rounded-xl text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-primary placeholder-on-surface-variant/50"
            placeholder="Filtrar por nome, fiscal..."
          />
        </div>

        {/* Covenant Selector Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-on-surface-variant whitespace-nowrap">Convênio:</span>
          <select
            value={selectedCovenantId}
            onChange={(e) => setSelectedCovenantId(e.target.value)}
            className="w-full text-xs bg-baseline border border-outline-variant rounded-xl px-2 py-2 font-bold focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="ALL">Todos os Ativos</option>
            {covenants.map((cov) => (
              <option key={cov.id} value={cov.id}>
                {cov.id} - {cov.title.substring(0, 35)}...
              </option>
            ))}
          </select>
        </div>

        {/* Status filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-on-surface-variant whitespace-nowrap">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full text-xs bg-baseline border border-outline-variant rounded-xl px-2 py-2 font-bold focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="ALL">Qualquer Estado</option>
            <option value="VERIFICADO">VERIFICADO (Aprovado)</option>
            <option value="PENDENTE">PENDENTE (Aguardando)</option>
            <option value="DILIGENCIADO">DILIGENCIADO (Ajustar)</option>
          </select>
        </div>
      </div>

      {/* Document table area */}
      <div className="bg-white rounded-2xl border border-outline-variant shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="bg-[#eff3ff] text-on-surface-variant font-label-sm text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3 border-b border-outline-variant">Documento / Nome</th>
                <th className="px-6 py-3 border-b border-outline-variant">Instrumento</th>
                <th className="px-6 py-3 border-b border-outline-variant">Fase / Tipo</th>
                <th className="px-6 py-3 border-b border-outline-variant">Status</th>
                <th className="px-6 py-3 border-b border-outline-variant">Data Cadastro / Resg.</th>
                <th className="px-6 py-3 border-b border-outline-variant">Responsável</th>
                <th className="px-6 py-3 border-b border-outline-variant text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30 text-xs sm:text-sm text-on-surface text-left">
              {filteredAnnexes.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-on-surface-variant/60">
                    <span className="material-symbols-outlined text-4xl mb-2 text-outline-variant">folder_zip</span>
                    <p className="font-semibold">Nenhum anexo encontrado para os filtros ativos.</p>
                  </td>
                </tr>
              ) : (
                filteredAnnexes.map(({ doc, parentCovenant }) => (
                  <tr key={doc.id} className="hover:bg-neutral-50/70 transition-colors">
                    {/* Doc Title */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px]">
                          picture_as_pdf
                        </span>
                        <div>
                          <p className="font-bold text-on-surface">{doc.name}</p>
                          <p className="text-[10px] text-on-surface-variant/70 font-mono">MD5: {doc.id}</p>
                        </div>
                      </div>
                    </td>

                    {/* Covenant ID */}
                    <td className="px-6 py-4 font-black text-xs text-[#af195f] hover:underline cursor-pointer">
                      {parentCovenant.id}
                    </td>

                    {/* Type / Stage */}
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-[#584147] font-bold text-[10px]">
                        {doc.type}
                      </span>
                    </td>

                    {/* Status Pill */}
                    <td className="px-6 py-4">
                      <span
                        onClick={() => {
                          const nextStatus: DocumentChecklist['status'] =
                            doc.status === 'VERIFICADO' ? 'PENDENTE' : 'VERIFICADO';
                          onUpdateDocumentStatus(parentCovenant.id, doc.id, nextStatus);
                        }}
                        className={`inline-flex items-center px-2 py-0.5 rounded-lg font-black text-[9px] cursor-pointer hover:opacity-80 transition-opacity ${
                          doc.status === 'VERIFICADO'
                            ? 'bg-green-100 text-green-800'
                            : doc.status === 'DILIGENCIADO'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                        title="Alternar verificação"
                      >
                        <span className="material-symbols-outlined text-[12px] mr-1">
                          {doc.status === 'VERIFICADO'
                            ? 'check_circle'
                            : doc.status === 'DILIGENCIADO'
                            ? 'error'
                            : 'pending'}
                        </span>
                        {doc.status}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="px-6 py-4 font-semibold text-xs text-on-surface-variant/80">
                      {doc.date || '—'}
                    </td>

                    {/* Responsable */}
                    <td className="px-6 py-4 font-semibold text-xs text-on-surface-variant/85">
                      {doc.responsable || '—'}
                    </td>

                    {/* Action buttons */}
                    <td className="px-6 py-4 text-right">
                      <div className="flex gap-1.5 justify-end">
                        <button
                          onClick={() => handleDownloadFile(doc.name)}
                          className="p-1 hover:text-primary transition-colors text-on-surface-variant hover:bg-neutral-100 rounded material-symbols-outlined text-[18px]"
                          title="Fazer Download"
                        >
                          download
                        </button>
                        <button
                          onClick={() => alert(`Assinatura eletrônica válida. Certificado digital ICP-Brasil válido emitido por SES-CE fiscal.`)}
                          className="p-1 hover:text-primary transition-colors text-on-surface-variant hover:bg-neutral-100 rounded material-symbols-outlined text-[18px]"
                          title="Certificado de Assinatura"
                        >
                          verified_user
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Dialog Pop-up Simulator */}
      <AnimatePresence>
        {isUploading && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsUploading(false)}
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
                  Carregar Documento Digitalizado
                </h3>
                <button
                  onClick={() => setIsUploading(false)}
                  className="p-1 text-on-surface-variant hover:text-primary material-symbols-outlined"
                >
                  close
                </button>
              </div>

              <form onSubmit={handleUploadSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                    Selecionar Convênio Destinatário
                  </label>
                  <select
                    value={uploadCovenantId}
                    onChange={(e) => setUploadCovenantId(e.target.value)}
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
                    Nome / Título do Documento
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Nota Fiscal de Equipamentos de UTI"
                    value={uploadDocName}
                    onChange={(e) => setUploadDocName(e.target.value)}
                    className="w-full text-xs bg-[#f9f9ff] border border-outline-variant rounded-lg p-2.5 font-semibold focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                      Fase do Documento
                    </label>
                    <select
                      value={uploadDocType}
                      onChange={(e) => setUploadDocType(e.target.value)}
                      className="w-full text-xs bg-[#f9f9ff] border border-outline-variant rounded-lg p-2 font-bold focus:outline-none"
                    >
                      <option value="Formalização">Formalização</option>
                      <option value="Execução">Execução</option>
                      <option value="Financeiro">Financeiro</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase mb-1">
                      Responsável Local
                    </label>
                    <input
                      type="text"
                      required
                      value={uploadResponsavel}
                      onChange={(e) => setUploadResponsavel(e.target.value)}
                      className="w-full text-xs bg-[#f9f9ff] border border-outline-variant rounded-lg p-2.5 font-semibold focus:outline-none"
                    />
                  </div>
                </div>

                {/* Simulated file drop region */}
                <div className="p-6 border-2 border-dashed border-outline-variant rounded-xl text-center space-y-1 bg-[#f9f9ff] hover:bg-[#eff3ff]/50 transition-colors cursor-pointer">
                  <span className="material-symbols-outlined text-4xl text-primary animate-bounce">
                    upload_file
                  </span>
                  <p className="font-bold text-xs text-on-surface">Arraste um PDF aqui</p>
                  <p className="text-[10px] text-on-surface-variant/70">
                    Formatos aceitos: PDF, PNG, XML assinados digitalmente (Máx 25MB)
                  </p>
                </div>

                <div className="pt-2 border-t border-outline-variant/50 flex justify-end gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setIsUploading(false)}
                    className="px-4 py-2 border border-outline-variant rounded-lg font-bold"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-primary text-white font-bold rounded-lg hover:bg-opacity-95"
                  >
                    Fazer Upload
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
