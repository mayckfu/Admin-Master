/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { INITIAL_COVENANTS, INITIAL_ALERTS } from './data';
import { Covenant, DocumentChecklist, QuickAlert } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import CovenantDetailsView from './components/CovenantDetailsView';
import NewCovenantModal from './components/NewCovenantModal';
import CovenantsListView from './components/CovenantsListView';
import AnnexesView from './components/AnnexesView';
import FinanceView from './components/FinanceView';
import SettingsView from './components/SettingsView';
import SupportView from './components/SupportView';

export default function App() {
  const [covenants, setCovenants] = useState<Covenant[]>(INITIAL_COVENANTS);
  const [alerts, setAlerts] = useState<QuickAlert[]>(INITIAL_ALERTS);
  const [selectedYear, setSelectedYear] = useState<number>(2024);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Navigation: 'dashboard' | 'covenants' | 'checklist' | 'annexes' | 'finance' | 'settings' | 'support'
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [selectedCovenantId, setSelectedCovenantId] = useState<string | null>(null);
  const [isNewCovenantModalOpen, setIsNewCovenantModalOpen] = useState(false);

  // Sync currentTab parameter and selection
  useEffect(() => {
    if (currentTab === 'dashboard') {
      setSelectedCovenantId(null);
    } else if (currentTab === 'checklist') {
      // Default to showing the primary covenant of UTI Hospital Regional from screenshot if none selected
      if (!selectedCovenantId) {
        setSelectedCovenantId('#8892/2023');
      }
    } else if (currentTab !== 'checklist') {
      // Clear active details view selection for other root level tabs
      setSelectedCovenantId(null);
    }
  }, [currentTab]);

  // Recalculates covenant statistics when documents list updates
  const updateCovenantPercentage = (cov: Covenant): Covenant => {
    const totalDocs = cov.documents.length;
    if (totalDocs === 0) return { ...cov, completionPercentage: 0 };
    const verifiedCount = cov.documents.filter(d => d.status === 'VERIFICADO').length;
    const percentage = Math.round((verifiedCount / totalDocs) * 100);
    return {
      ...cov,
      documentsCheckedCount: verifiedCount,
      documentsTotalCount: totalDocs,
      completionPercentage: percentage
    };
  };

  // Callback to update document status reactively
  const handleUpdateDocumentStatus = (
    covenantId: string,
    docId: string,
    newStatus: DocumentChecklist['status']
  ) => {
    setCovenants(prevCovenants =>
      prevCovenants.map(cov => {
        if (cov.id === covenantId) {
          const updatedDocs = cov.documents.map(doc => {
            if (doc.id === docId) {
              return { 
                ...doc, 
                status: newStatus,
                date: newStatus === 'VERIFICADO' ? new Date().toLocaleDateString('pt-BR') : '—',
                responsable: newStatus === 'VERIFICADO' ? 'Dra. Helena Souza' : doc.responsable
              };
            }
            return doc;
          });
          
          return updateCovenantPercentage({
            ...cov,
            documents: updatedDocs
          });
        }
        return cov;
      })
    );
  };

  // Callback to add a new custom document directly into checklist
  const handleAddDocument = (
    covenantId: string,
    newDoc: Omit<DocumentChecklist, 'id'>
  ) => {
    setCovenants(prevCovenants =>
      prevCovenants.map(cov => {
        if (cov.id === covenantId) {
          const generatedId = `doc-${Date.now()}`;
          const updatedDocs = [...cov.documents, { ...newDoc, id: generatedId }];
          
          return updateCovenantPercentage({
            ...cov,
            documents: updatedDocs
          });
        }
        return cov;
      })
    );
  };

  // Callback to change dynamic covenant status via headers
  const handleUpdateCovenantStatus = (covenantId: string, status: Covenant['status']) => {
    setCovenants(prevCovenants =>
      prevCovenants.map(cov => {
        if (cov.id === covenantId) {
          return { ...cov, status };
        }
        return cov;
      })
    );
  };

  // Callback to save a newly added covenant through mock form
  const handleSaveNewCovenant = (newCovenant: Covenant) => {
    setCovenants(prev => [newCovenant, ...prev]);
    // Optional banner
    setAlerts(prev => [
      {
        id: `alert-${Date.now()}`,
        type: 'info',
        title: 'Novo Convênio Ativado',
        description: `Instrumento ${newCovenant.id} cadastrado com sucesso.`,
        icon: 'notifications_active'
      },
      ...prev
    ]);
  };

  // Callback to delete a covenant
  const handleDeleteCovenant = (id: string) => {
    setCovenants(prev => prev.filter(c => c.id !== id));
  };

  // Callback to remove/dismiss alerts
  const handleDismissAlert = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  // Callback when user triggers alerts from the notification tray
  const handleTriggerAlert = (alertItem: QuickAlert) => {
    // Navigate straight to the detailed covenants checklists and notify
    if (alertItem.title.includes('Convênio') || alertItem.description.includes('Convênio')) {
      // Find matching covenant ID in description or default to primary
      const matchId = alertItem.description.match(/#\d+[\/\-\w]*/)?.[0] || '#8892/2023';
      const exists = covenants.some(c => c.id === matchId);
      if (exists) {
        setSelectedCovenantId(matchId);
        setCurrentTab('checklist');
      } else {
        alert(`O convênio ${matchId} referenciado no alerta não está carregado.`);
      }
    } else {
      alert(`Informações do alerta: ${alertItem.title}. ${alertItem.description}`);
    }
  };

  const activeCovenant = covenants.find(c => c.id === selectedCovenantId);

  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#121c2a] flex antialiased">
      
      {/* Dynamic Sidebar Navigation */}
      <Sidebar
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          if (tab === 'dashboard') {
            setSelectedCovenantId(null);
          }
        }}
        onOpenNewCovenant={() => setIsNewCovenantModalOpen(true)}
      />

      {/* Main Content Wrapper */}
      <div className="ml-64 flex-1 flex flex-col min-h-screen relative pb-16">
        
        {/* Top Navigator Bar */}
        <Header
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          alerts={alerts}
          onTriggerAlert={handleTriggerAlert}
        />

        {/* Dynamic Page body rendered inside spacing frame */}
        <main className="mt-16 p-6 flex-1 overflow-y-auto max-w-(--size-max-width) mx-auto w-full transition-all duration-300">
          
          {selectedCovenantId && activeCovenant ? (
            /* Covenant Detailed check-list Sheet view */
            <CovenantDetailsView
              covenant={activeCovenant}
              onBackToDashboard={() => {
                setSelectedCovenantId(null);
                setCurrentTab('dashboard');
              }}
              onUpdateDocumentStatus={handleUpdateDocumentStatus}
              onAddDocument={handleAddDocument}
              onUpdateCovenantStatus={handleUpdateCovenantStatus}
            />
          ) : (
            /* Choose view dynamically based on currentTab when no specific covenant is selected */
            <>
              {currentTab === 'dashboard' && (
                <DashboardView
                  covenants={covenants}
                  alerts={alerts}
                  searchQuery={searchQuery}
                  onOpenDetails={(id) => {
                    setSelectedCovenantId(id);
                    setCurrentTab('checklist');
                  }}
                  onOpenNewCovenant={() => setIsNewCovenantModalOpen(true)}
                  onDeleteCovenant={handleDeleteCovenant}
                  onDismissAlert={handleDismissAlert}
                />
              )}

              {currentTab === 'covenants' && (
                <CovenantsListView
                  covenants={covenants}
                  searchQuery={searchQuery}
                  onOpenDetails={(id) => {
                    setSelectedCovenantId(id);
                    setCurrentTab('checklist');
                  }}
                  onOpenNewCovenant={() => setIsNewCovenantModalOpen(true)}
                  onDeleteCovenant={handleDeleteCovenant}
                />
              )}

              {currentTab === 'annexes' && (
                <AnnexesView
                  covenants={covenants}
                  onUpdateDocumentStatus={handleUpdateDocumentStatus}
                  onAddDocument={handleAddDocument}
                />
              )}

              {currentTab === 'finance' && (
                <FinanceView
                  covenants={covenants}
                  selectedYear={selectedYear}
                />
              )}

              {currentTab === 'settings' && (
                <SettingsView />
              )}

              {currentTab === 'support' && (
                <SupportView />
              )}
            </>
          )}

        </main>

        {/* Footer info brand elements bar */}
        <footer className="absolute bottom-0 right-0 left-0 bg-white dark:bg-slate-900 border-t border-outline-variant h-14 px-6 flex justify-between items-center text-xs">
          <p className="font-semibold text-on-surface-variant/70">
            © {selectedYear} SIGEC Saúde - Sistema de Gestão de Convênios de Saúde
          </p>
          <div className="flex gap-4 font-bold text-on-surface-variant">
            <button onClick={() => alert('Políticas de Privacidade')} className="hover:text-primary transition-colors cursor-pointer">
              Aviso de Privacidade
            </button>
            <button onClick={() => alert('Termos de Serviço')} className="hover:text-primary transition-colors cursor-pointer">
              Termos de Uso
            </button>
            <a 
              href="#portal" 
              onClick={(e) => {
                e.preventDefault();
                alert('Acessando o Portal Institucional do Governo do Estado Ceará...');
              }} 
              className="text-primary hover:underline"
            >
              Portal Institucional
            </a>
          </div>
        </footer>

      </div>

      {/* Persistent New Covenant creation form Modal dialog overlay */}
      <NewCovenantModal
        isOpen={isNewCovenantModalOpen}
        onClose={() => setIsNewCovenantModalOpen(false)}
        onSave={handleSaveNewCovenant}
      />

    </div>
  );
}
