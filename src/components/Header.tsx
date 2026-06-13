/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { QuickAlert } from '../types';

interface HeaderProps {
  selectedYear: number;
  setSelectedYear: (year: number) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  alerts: QuickAlert[];
  onTriggerAlert: (alert: QuickAlert) => void;
}

export default function Header({
  selectedYear,
  setSelectedYear,
  searchQuery,
  setSearchQuery,
  alerts,
  onTriggerAlert
}: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="fixed top-0 right-0 w-[calc(100%-16rem)] z-40 bg-white dark:bg-slate-900 border-b border-outline-variant dark:border-outline shadow-xs flex justify-between items-center h-16 px-6">
      {/* Left side: Search & Year navigation */}
      <div className="flex items-center gap-8 flex-1">
        <div className="relative w-80 max-w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#eff3ff]/60 border border-[#dfbec6]/40 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent text-sm text-on-surface focus:outline-none placeholder-on-surface-variant/50 font-body-md"
            placeholder="Buscar convênios, prefeitura, status..."
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant/50 hover:text-primary text-[16px]"
            >
              close
            </button>
          )}
        </div>

        {/* Years navigator */}
        <div className="flex gap-4">
          {[2024, 2023, 2022].map((year) => {
            const isSelected = selectedYear === year;
            return (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`font-title-md text-sm transition-all relative py-1 duration-200 ${
                  isSelected
                    ? 'text-primary font-bold border-b-2 border-primary'
                    : 'text-on-surface-variant hover:text-primary opacity-80'
                }`}
              >
                {year}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right side: Alerts bell, action links, and avatar profile block */}
      <div className="flex items-center gap-4">
        {/* Buttons */}
        <div className="flex items-center gap-1.5 relative">
          {/* Bell Notifications */}
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={`p-2 rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant relative ${
              showNotifications ? 'bg-secondary-container/20 text-primary' : ''
            }`}
          >
            <span className="material-symbols-outlined text-[22px]">notifications</span>
            {alerts.length > 0 && (
              <span className="absolute top-1 right-1 bg-primary text-white text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold font-sans">
                {alerts.length}
              </span>
            )}
          </button>

          {/* Apps panel */}
          <button className="p-2 rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant">
            <span className="material-symbols-outlined text-[22px]">apps</span>
          </button>

          {/* Quick Notifications Popup Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-11 w-80 bg-white border border-outline-variant rounded-xl shadow-lg p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex justify-between items-center pb-2 border-b border-outline-variant mb-2">
                <span className="text-xs font-bold text-on-surface-variant uppercase">Alertas Ativos</span>
                <span className="text-[10px] bg-primary-fixed text-primary px-1.5 py-0.5 rounded font-bold">
                  {alerts.length} novos
                </span>
              </div>
              
              {alerts.length === 0 ? (
                <p className="text-xs text-on-surface-variant text-center py-4">Nenhuma pendência crítica!</p>
              ) : (
                <div className="space-y-1.5 max-h-60 overflow-y-auto custom-scrollbar">
                  {alerts.map((alert) => (
                    <button
                      key={alert.id}
                      onClick={() => {
                        onTriggerAlert(alert);
                        setShowNotifications(false);
                      }}
                      className="w-full flex items-start gap-2.5 p-2 rounded-lg hover:bg-[#eff3ff] transition-all text-left group"
                    >
                      <span className={`material-symbols-outlined text-sm mt-0.5 ${
                        alert.type === 'error' ? 'text-primary' : 'text-secondary'
                      }`}>
                        {alert.icon}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-on-surface group-hover:text-primary transition-colors truncate">
                          {alert.title}
                        </p>
                        <p className="text-[10px] text-on-surface-variant line-clamp-2">
                          {alert.description}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Separator */}
        <div className="h-8 w-[1px] bg-outline-variant mx-1"></div>

        {/* User Block */}
        <div className="flex items-center gap-2.5">
          <img
            alt="Dra. Helena Souza"
            className="w-9 h-9 rounded-full object-cover border-2 border-primary-fixed shadow-xs"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuhp2SO2r0Q87kx2csDn2CAdFnk7OAZ1GolRbWQWkcHYXf6i7CnohFqIno7fMNz-cnM78IBlvSP5MKUx8KfX6RWGE3_CQlBkmC_DE6nUJJ8vxVp90xc_Leo7-lxYjLiDgGMgH1i4SxmYCDTBzVlgC2HtO5_E1EMZyrL8KoQct_rbcMb1jEmnSOckZY7L2PvsVv7YmLdMS-5nFAzfBdMJi_Rw_TEiFbyqMnmMde7PkM46cxIngozzd8S37m5-m8OE81tdYttRf5ueC4"
          />
          <div className="hidden lg:block">
            <p className="font-label-sm text-xs font-extrabold text-on-surface leading-tight">
              Dra. Helena Souza
            </p>
            <p className="text-[10px] font-semibold text-on-surface-variant leading-none">
              Gestora de Convênios
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
