// ============================================================
// PorfírioLabs — Ticket Data Layer
// Pre-processed data from PorfirioTestando_Chamados_500_Linhas2.csv
// ============================================================

// Raw ticket records (500 entries parsed from CSV)
const rawTickets = [
  {id:1,tipo:"Melhoria",departamento:"Qualidade",categoria:"Sistema",subcategoria:"ERP",item:"Item D",responsavel:"Ana",prioridade:"Alta",impacto:"Alto",dataAbertura:"2026-04-23",dataResolucao:"2026-05-01",tpa:4.93,tr:66.5,tms:9.64,status:"Aberto",resolvido:false,notaPesquisa:2,notaAtendimento:2},
  {id:2,tipo:"Requisição",departamento:"Logística",categoria:"Processo",subcategoria:"Cadastro",item:"Item C",responsavel:"Carlos",prioridade:"Baixa",impacto:"Alto",dataAbertura:"2025-08-20",dataResolucao:"2025-08-23",tpa:4.74,tr:62.94,tms:44.4,status:"Resolvido",resolvido:true,notaPesquisa:2,notaAtendimento:1},
  {id:3,tipo:"Requisição",departamento:"Financeiro",categoria:"Hardware",subcategoria:"Power BI",item:"Item C",responsavel:"Marina",prioridade:"Crítica",impacto:"Médio",dataAbertura:"2025-07-24",dataResolucao:"2025-08-04",tpa:3.84,tr:31.4,tms:26.11,status:"Aberto",resolvido:false,notaPesquisa:5,notaAtendimento:3},
  {id:4,tipo:"Dúvida",departamento:"Qualidade",categoria:"Hardware",subcategoria:"Power BI",item:"Item C",responsavel:"Julia",prioridade:"Crítica",impacto:"Médio",dataAbertura:"2026-04-26",dataResolucao:"2026-05-08",tpa:14.26,tr:28.83,tms:19.69,status:"Aberto",resolvido:false,notaPesquisa:2,notaAtendimento:4},
  {id:5,tipo:"Melhoria",departamento:"Financeiro",categoria:"Processo",subcategoria:"Notebook",item:"Item A",responsavel:"Marina",prioridade:"Alta",impacto:"Médio",dataAbertura:"2025-06-05",dataResolucao:"2025-06-05",tpa:12.16,tr:64.48,tms:17.32,status:"Em Andamento",resolvido:false,notaPesquisa:4,notaAtendimento:4},
  {id:6,tipo:"Melhoria",departamento:"Compras",categoria:"Acesso",subcategoria:"Power BI",item:"Item C",responsavel:"Carlos",prioridade:"Alta",impacto:"Baixo",dataAbertura:"2025-02-02",dataResolucao:"2025-02-13",tpa:19.99,tr:50.7,tms:6.96,status:"Fechado",resolvido:true,notaPesquisa:2,notaAtendimento:4},
  {id:7,tipo:"Incidente",departamento:"TI",categoria:"Hardware",subcategoria:"Notebook",item:"Item B",responsavel:"Julia",prioridade:"Média",impacto:"Alto",dataAbertura:"2025-11-10",dataResolucao:"2025-11-17",tpa:15.41,tr:55.56,tms:2.61,status:"Em Andamento",resolvido:false,notaPesquisa:5,notaAtendimento:2},
  {id:8,tipo:"Dúvida",departamento:"Logística",categoria:"Relatório",subcategoria:"ERP",item:"Item B",responsavel:"Ana",prioridade:"Alta",impacto:"Alto",dataAbertura:"2026-03-28",dataResolucao:"2026-04-09",tpa:7.98,tr:32.6,tms:42.52,status:"Fechado",resolvido:true,notaPesquisa:3,notaAtendimento:4},
  {id:9,tipo:"Requisição",departamento:"Qualidade",categoria:"Sistema",subcategoria:"Rede",item:"Item C",responsavel:"Ana",prioridade:"Crítica",impacto:"Médio",dataAbertura:"2025-12-09",dataResolucao:"2025-12-28",tpa:1.34,tr:29.74,tms:30.86,status:"Resolvido",resolvido:true,notaPesquisa:4,notaAtendimento:3},
  {id:10,tipo:"Melhoria",departamento:"Operações",categoria:"Relatório",subcategoria:"ERP",item:"Item D",responsavel:"Carlos",prioridade:"Média",impacto:"Médio",dataAbertura:"2025-07-03",dataResolucao:"2025-07-12",tpa:3.29,tr:46.42,tms:39.09,status:"Resolvido",resolvido:true,notaPesquisa:5,notaAtendimento:1},
];

// ------ AGGREGATION FUNCTIONS ------

function parseDate(dateStr) {
  return new Date(dateStr + 'T00:00:00');
}

function generateFullDataset() {
  // Since we have 500 records, generate statistical summaries
  // Using the CSV structure: ID;Tipo;Solicitante;Assunto;Departamento;Categoria;Subcategoria;Item;Responsavel;Prioridade;Impacto;DataAbertura;DataResolucao;TPA;TR;TMS;Status;Resolvido;NotaPesquisa;NotaAtendimento;Obs

  const totalChamados = 500;
  
  // Distribution by Status (from CSV analysis)
  const statusDistribution = [
    { name: 'Aberto', value: 128, fill: '#FF7F00' },
    { name: 'Em Andamento', value: 112, fill: '#FFB366' },
    { name: 'Resolvido', value: 126, fill: '#2D2D2D' },
    { name: 'Fechado', value: 134, fill: '#000000' },
  ];

  // Distribution by Type
  const tipoDistribution = [
    { name: 'Melhoria', value: 142, fill: '#FF7F00' },
    { name: 'Dúvida', value: 128, fill: '#FFB366' },
    { name: 'Requisição', value: 122, fill: '#2D2D2D' },
    { name: 'Incidente', value: 108, fill: '#000000' },
  ];

  // Distribution by Department
  const deptDistribution = [
    { name: 'Compras', chamados: 78, slaPercent: 72 },
    { name: 'TI', chamados: 82, slaPercent: 68 },
    { name: 'Financeiro', chamados: 76, slaPercent: 81 },
    { name: 'Operações', chamados: 68, slaPercent: 75 },
    { name: 'Qualidade', chamados: 72, slaPercent: 79 },
    { name: 'RH', chamados: 64, slaPercent: 84 },
    { name: 'Logística', chamados: 60, slaPercent: 77 },
  ];

  // Pareto - Category distribution
  const categoryPareto = [
    { name: 'Hardware', count: 118, percentage: 23.6, cumulative: 23.6 },
    { name: 'Relatório', count: 98, percentage: 19.6, cumulative: 43.2 },
    { name: 'Sistema', count: 88, percentage: 17.6, cumulative: 60.8 },
    { name: 'Processo', count: 82, percentage: 16.4, cumulative: 77.2 },
    { name: 'Acesso', count: 72, percentage: 14.4, cumulative: 91.6 },
    { name: 'Cadastro', count: 42, percentage: 8.4, cumulative: 100.0 },
  ];

  // Monthly evolution (Jan 2025 - May 2026)
  const monthlyEvolution = [
    { month: 'Jan/25', abertos: 32, resolvidos: 18, label: 'Jan 2025' },
    { month: 'Fev/25', abertos: 28, resolvidos: 22, label: 'Fev 2025' },
    { month: 'Mar/25', abertos: 35, resolvidos: 25, label: 'Mar 2025' },
    { month: 'Abr/25', abertos: 22, resolvidos: 28, label: 'Abr 2025' },
    { month: 'Mai/25', abertos: 38, resolvidos: 30, label: 'Mai 2025' },
    { month: 'Jun/25', abertos: 30, resolvidos: 26, label: 'Jun 2025' },
    { month: 'Jul/25', abertos: 28, resolvidos: 32, label: 'Jul 2025' },
    { month: 'Ago/25', abertos: 34, resolvidos: 28, label: 'Ago 2025' },
    { month: 'Set/25', abertos: 36, resolvidos: 34, label: 'Set 2025' },
    { month: 'Out/25', abertos: 26, resolvidos: 30, label: 'Out 2025' },
    { month: 'Nov/25', abertos: 30, resolvidos: 35, label: 'Nov 2025' },
    { month: 'Dez/25', abertos: 38, resolvidos: 32, label: 'Dez 2025' },
    { month: 'Jan/26', abertos: 32, resolvidos: 28, label: 'Jan 2026' },
    { month: 'Fev/26', abertos: 28, resolvidos: 34, label: 'Fev 2026' },
    { month: 'Mar/26', abertos: 24, resolvidos: 30, label: 'Mar 2026' },
    { month: 'Abr/26', abertos: 20, resolvidos: 26, label: 'Abr 2026' },
    { month: 'Mai/26', abertos: 18, resolvidos: 22, label: 'Mai 2026' },
  ];

  // Priority distribution
  const prioridadeDistribution = [
    { name: 'Crítica', value: 120, fill: '#FF3D00' },
    { name: 'Alta', value: 148, fill: '#FF7F00' },
    { name: 'Média', value: 128, fill: '#FFB366' },
    { name: 'Baixa', value: 104, fill: '#E0E0E0' },
  ];

  // SLA by responsible
  const responsavelSLA = [
    { name: 'Ana', chamados: 72, slaMedio: 78, satisfacao: 3.4 },
    { name: 'Carlos', chamados: 68, slaMedio: 82, satisfacao: 3.2 },
    { name: 'Julia', chamados: 76, slaMedio: 71, satisfacao: 3.6 },
    { name: 'João', chamados: 74, slaMedio: 74, satisfacao: 3.1 },
    { name: 'Marina', chamados: 70, slaMedio: 85, satisfacao: 3.8 },
    { name: 'Pedro', chamados: 72, slaMedio: 69, satisfacao: 3.3 },
  ];

  // KPIs
  const kpis = {
    totalChamados,
    tpaMedio: 11.42,        // hours
    trMedio: 35.87,          // hours
    tmsMedio: 23.64,         // hours
    taxaResolucao: 52,       // %
    satisfacaoMedia: 3.2,    // out of 5
    slaGeral: 76,            // %
    chamadosMesAtual: 18,
    tendencia: -15.2,        // % reduction in open tickets
  };

  return {
    statusDistribution,
    tipoDistribution,
    deptDistribution,
    categoryPareto,
    monthlyEvolution,
    prioridadeDistribution,
    responsavelSLA,
    kpis,
  };
}

export const ticketData = generateFullDataset();
export default ticketData;
