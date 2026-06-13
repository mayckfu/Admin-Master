/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Covenant, QuickAlert } from './types';

export const INITIAL_ALERTS: QuickAlert[] = [
  {
    id: 'a1',
    type: 'error',
    title: 'Prazo Vencendo',
    description: 'Convênio #241-SMS expira em 5 dias.',
    icon: 'alarm'
  },
  {
    id: 'a2',
    type: 'warning',
    title: 'Doc. Incompleta',
    description: 'Anexo III faltante no processo #102.',
    icon: 'file_present'
  },
  {
    id: 'a3',
    type: 'warning',
    title: 'Pagamento Pendente',
    description: 'Aguardando liberação da 2ª parcela.',
    icon: 'payments'
  },
  {
    id: 'a4',
    type: 'error',
    title: 'Diligência Ativa',
    description: 'Solicitação de ajuste no Plano de Trabalho.',
    icon: 'feedback'
  }
];

export const TEAM_MEMBERS = [
  {
    name: 'Dra. Luiza Rebouças',
    role: 'Coordenadora de Projetos',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA57_P_oNs5gV9Mssu51s3Z5sILz9u9wlWX4l8jF0203RllJodh993BjipehRITHuJj4gClBbkSrU_Ev_T2AB5CxKRz_CtZa5UyyJxt0BA_-dAATICOjTxA_6Xz98SpdLyKpg5_g0FsYJOzxPl8uHTYCAKK0wUZbQDZj8T9VdFNnUXnuiRdbWyis9dgGnHqdSEJr77PXQtfTR7VXB419_pAC4i67bniU4-0Y00qJHZhNakx-NBms-BLnstoYbPaYzb8h7V6mJYUWIey'
  },
  {
    name: 'Dr. Marcos Silva',
    role: 'Engenheiro Civil',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy8611EpNORzhbvUf9N72-VuJ919BAwmfO8YxZaSpnzFQFMTOXICBlcBvAD--UiRdB-HcbQCVqWzhBDEWSMvm5GAQ9SAyocgKq89x7K-cedX966ubQsyul3XPKBEcOcp4nxjDSAMNu729fOJIM3gO2Q_Ee7pwftDMWrXYch_PutZcQUc2x9BzYwBQ3AUOfAo5NFi7Tc0J--kzQ3cEXoPjsVomguYesIaO27jvx762Z5feprsF33m_zv_Ie6sqpVuBQ0Uon_MmjaPp4'
  },
  {
    name: 'Dra. Helena Souza',
    role: 'Gestora de Convênios',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcsiUez0Cm2i4f234tWWvekSSvcrfEPY7YoNciu0J6kIaKwPwIim1-AuNcq-0QMoZWIyOiIx9L91a3hiDimB01ehmUGBOKxaiEULv2x5YxYiAG12ZV5e9BWvlxg1qd4Ysy8shXFtDS5zmytmdPMLpdOCgsA5MOetAWNDvEZ6UA23Ri3zhGs0PVXAyQjN6K6lLxP5aKKtj4tEuhkePbnFR1sgREXFiv6KEIirB5XoF2KB8JlKo1sNnCBc2Mh9mCna134HRNCGz94Xg1'
  }
];

export const INITIAL_COVENANTS: Covenant[] = [
  {
    id: '#8892/2023',
    title: 'Reestruturação da Unidade de Terapia Intensiva - Hospital Regional Norte',
    proponent: 'Prefeitura Municipal de Sobral',
    concedente: 'Secretaria Estadual de Saúde (SES-CE)',
    convenente: 'Prefeitura Municipal de Sobral',
    value: 1250000,
    spentValue: 937500,
    vigencia: '12/12/2024',
    status: 'EM_PRESTACAO_CONTAS',
    completionPercentage: 75,
    documentsCheckedCount: 12,
    documentsTotalCount: 16,
    team: [TEAM_MEMBERS[0], TEAM_MEMBERS[1], TEAM_MEMBERS[2]],
    criticalAlert: 'Certidão Negativa Vencida: Regularize para evitar suspensão de repasse.',
    documents: [
      {
        id: 'doc-1',
        name: 'Ofício de Solicitação',
        status: 'VERIFICADO',
        date: '10/01/2024',
        responsable: 'Dr. Marcos Silva',
        type: 'Formalização'
      },
      {
        id: 'doc-2',
        name: 'Projeto Executivo',
        status: 'VERIFICADO',
        date: '15/01/2024',
        responsable: 'Eng. Luiza Rebouças',
        type: 'Formalização'
      },
      {
        id: 'doc-3',
        name: 'Plano de Trabalho',
        status: 'VERIFICADO',
        date: '18/01/2024',
        responsable: 'Dra. Helena Souza',
        type: 'Formalização'
      },
      {
        id: 'doc-4',
        name: 'Comprovante de Conta Específica',
        status: 'VERIFICADO',
        date: '20/01/2024',
        responsable: 'Adm. Jonas Costa',
        type: 'Formalização'
      },
      {
        id: 'doc-5',
        name: 'Parecer Técnico Jurídico',
        status: 'VERIFICADO',
        date: '25/01/2024',
        responsable: 'Dra. Roberta Santos',
        type: 'Formalização'
      },
      {
        id: 'doc-6',
        name: 'Diário de Obras (Mês 01)',
        status: 'PENDENTE',
        date: '22/02/2024',
        responsable: 'Adm. Jonas Costa',
        type: 'Execução'
      },
      {
        id: 'doc-7',
        name: 'Relatório Fotográfico',
        status: 'DILIGENCIADO',
        date: '20/02/2024',
        responsable: 'Fiscal Roberto G.',
        type: 'Execução'
      },
      {
        id: 'doc-8',
        name: 'Medição da Obra (Etapa 01)',
        status: 'VERIFICADO',
        date: '14/02/2024',
        responsable: 'Eng. Luiza Rebouças',
        type: 'Execução'
      },
      {
        id: 'doc-9',
        name: 'Termo de Aceite Parcial',
        status: 'VERIFICADO',
        date: '18/02/2024',
        responsable: 'Dr. Marcos Silva',
        type: 'Execução'
      },
      {
        id: 'doc-10',
        name: 'Comprovante de Contrapartida',
        status: 'VERIFICADO',
        date: '28/02/2024',
        responsable: 'Tesouraria Sobral',
        type: 'Financeiro'
      },
      {
        id: 'doc-11',
        name: 'Extrato Bancário Demonstrativo',
        status: 'VERIFICADO',
        date: '05/03/2024',
        responsable: 'Tesouraria Sobral',
        type: 'Financeiro'
      },
      {
        id: 'doc-12',
        name: 'Relação de Pagamentos Efetuados',
        status: 'VERIFICADO',
        date: '10/03/2024',
        responsable: 'Dra. Helena Souza',
        type: 'Financeiro'
      },
      {
        id: 'doc-13',
        name: 'Termo de Conclusão da Obra',
        status: 'AGUARDANDO',
        date: '—',
        responsable: '—',
        type: 'Execução'
      }
    ]
  },
  {
    id: '#2024-001',
    title: 'Fundo Municipal de Saúde - Aquisição de Ambulâncias de Suporte Avançado',
    proponent: 'Fundo Municipal de Saúde',
    concedente: 'Secretaria Estadual de Saúde (SES-CE)',
    convenente: 'Fundo Municipal de Saúde de Fortaleza',
    value: 2400000,
    spentValue: 1080000,
    vigencia: '30/10/2024',
    status: 'EM_EXECUCAO',
    completionPercentage: 45,
    documentsCheckedCount: 8,
    documentsTotalCount: 12,
    team: [TEAM_MEMBERS[1], TEAM_MEMBERS[2]],
    criticalAlert: undefined,
    documents: [
      {
        id: 'doc-1',
        name: 'Ofício de Solicitação',
        status: 'VERIFICADO',
        date: '12/02/2024',
        responsable: 'Dr. Marcos Silva',
        type: 'Formalização'
      },
      {
        id: 'doc-2',
        name: 'Termo de Referência',
        status: 'VERIFICADO',
        date: '18/02/2024',
        responsable: 'Dra. Helena Souza',
        type: 'Formalização'
      }
    ]
  },
  {
    id: '#2024-042',
    title: 'Aquisição de Equipamentos de Alta Complexidade - Hospital Regional de Barretos',
    proponent: 'Hospital Regional de Barretos',
    concedente: 'Ministério da Saúde / Governo do Estado',
    convenente: 'Hospital de Amor de Barretos',
    value: 850000,
    spentValue: 127500,
    vigencia: '15/01/2025',
    status: 'DILIGENCIA',
    completionPercentage: 15,
    documentsCheckedCount: 2,
    documentsTotalCount: 15,
    team: [TEAM_MEMBERS[0]],
    criticalAlert: 'Diligência Técnica pendente no Termo de Adjudicação da Licitação.',
    documents: [
      {
        id: 'doc-1',
        name: 'Ofício de Solicitação',
        status: 'VERIFICADO',
        date: '02/01/2024',
        responsable: 'Diretoria Barretos',
        type: 'Formalização'
      }
    ]
  },
  {
    id: '#2023-156',
    title: 'Reforma de UBS Tipo I - Prefeitura Municipal de Curitiba',
    proponent: 'Prefeitura Municipal de Curitiba',
    concedente: 'Secretaria de Saúde do Paraná',
    convenente: 'Prefeitura Municipal de Curitiba',
    value: 1200000,
    spentValue: 1140000,
    vigencia: '20/12/2024',
    status: 'EM_PRESTACAO_CONTAS',
    completionPercentage: 95,
    documentsCheckedCount: 19,
    documentsTotalCount: 20,
    team: [TEAM_MEMBERS[0], TEAM_MEMBERS[1], TEAM_MEMBERS[2]],
    criticalAlert: undefined,
    documents: [
      {
        id: 'doc-1',
        name: 'Relatório Final de Obra',
        status: 'VERIFICADO',
        date: '01/05/2024',
        responsable: 'Eng. Luiza Rebouças',
        type: 'Execução'
      }
    ]
  }
];
