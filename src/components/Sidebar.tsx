/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenNewCovenant: () => void;
}

export default function Sidebar({ currentTab, setCurrentTab, onOpenNewCovenant }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'covenants', label: 'Convênios', icon: 'handshake' },
    { id: 'checklist', label: 'Checklists', icon: 'fact_check' },
    { id: 'annexes', label: 'Anexos', icon: 'folder_open' },
    { id: 'finance', label: 'Financeiro', icon: 'payments' },
    { id: 'settings', label: 'Configurações', icon: 'settings' }
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-[#eff3ff] dark:bg-slate-900 flex flex-col py-6 px-4 z-50 border-r border-[#dfbec6]/50 shadow-sm">
      {/* Branding */}
      <div className="mb-8 px-2">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 flex items-center justify-center shrink-0 overflow-hidden bg-primary/10 rounded-xl">
            <span className="material-symbols-outlined text-2xl text-primary select-none font-bold">
              medical_services
            </span>
          </div>
          <div>
            <h1 className="font-headline-md text-lg font-extrabold text-primary tracking-tight leading-none mb-0.5">SIGEC Saúde</h1>
            <p className="text-[10px] font-extrabold text-on-surface-variant/70 tracking-wide uppercase leading-none">Gestão de Convênios</p>
          </div>
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 text-left group active:scale-[0.98] ${
                isActive
                  ? 'text-primary font-bold border-r-4 border-primary bg-secondary-container/20 shadow-xs'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-primary'
              }`}
            >
              <span 
                className={`material-symbols-outlined transition-colors ${
                  isActive ? 'text-primary font-fill' : 'text-on-surface-variant group-hover:text-primary'
                }`}
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : undefined }}
              >
                {item.icon}
              </span>
              <span className="font-body-md text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Utility Footer Buttons */}
      <div className="mt-auto border-t border-outline-variant pt-4 space-y-2">
        <button
          onClick={onOpenNewCovenant}
          className="w-full bg-primary hover:bg-opacity-90 active:scale-95 duration-150 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer text-sm"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Novo Convênio
        </button>

        <button 
          onClick={() => setCurrentTab('support')}
          className="w-full flex items-center gap-3 px-4 py-2 text-on-surface-variant/70 hover:text-primary hover:bg-surface-container-high/45 rounded-lg transition-all text-left text-xs font-semibold"
        >
          <span className="material-symbols-outlined text-[18px]">help</span>
          <span>Suporte & Ajuda</span>
        </button>

        <button 
          onClick={() => {
            if(confirm('Deseja realmente sair?')) {
              alert('Sessão encerrada.');
            }
          }}
          className="w-full flex items-center gap-3 px-4 py-2 text-[#ba1a1a]/80 hover:text-error hover:bg-error-container/20 rounded-lg transition-all text-left text-xs font-semibold"
        >
          <span className="material-symbols-outlined text-[18px]">logout</span>
          <span>Sair do Sistema</span>
        </button>
      </div>
    </aside>
  );
}
