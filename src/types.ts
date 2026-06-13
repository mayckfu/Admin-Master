/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TeamMember {
  name: string;
  role: string;
  avatarUrl: string;
}

export interface DocumentChecklist {
  id: string;
  name: string;
  status: 'VERIFICADO' | 'PENDENTE' | 'DILIGENCIADO' | 'AGUARDANDO';
  date: string;
  responsable: string;
  type: string; // 'Formalização' | 'Execução' | 'Financeiro'
}

export interface Covenant {
  id: string; // e.g. '#2024-001' or '#8892/2023'
  title: string;
  proponent: string;
  concedente: string;
  convenente: string;
  value: number;
  spentValue: number;
  vigencia: string;
  status: 'EM_EXECUCAO' | 'EM_PRESTACAO_CONTAS' | 'DILIGENCIA' | 'PLANO' | 'APROVADO';
  completionPercentage: number;
  documentsCheckedCount: number;
  documentsTotalCount: number;
  team: TeamMember[];
  documents: DocumentChecklist[];
  criticalAlert?: string;
}

export interface QuickAlert {
  id: string;
  type: 'error' | 'warning' | 'info';
  title: string;
  description: string;
  icon: string;
}
