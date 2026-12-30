/* =========================================================
   TUDO o que você costuma atualizar está neste arquivo.
   Regras: mantenha as aspas e as vírgulas como estão.
   ========================================================= */
window.DADOS = {
  nome: "Victoria Rodrigues",
  titulo: "Dashboards, Indicadores e Análise de Dados | RH & People Analytics",
  frase: "Transformando dados em informações estratégicas e decisões mais inteligentes.",
  foto: "foto.jpg",
  email: "Victoria.carol.022@gmail.com",
  linkedin: "https://www.linkedin.com/in/victoria-rodrigues-597252238",

  sobre: [
    "Sou estudante de Psicologia e de Gestão de Recursos Humanos, formada no Técnico em Administração, com experiência prática em rotinas de RH e Departamento Pessoal.",
    "Tenho interesse em desenvolver soluções que integrem Gestão de Pessoas, análise de dados, indicadores e tecnologia."
  ],
  formacao: [
    { curso: "Psicologia", status: "Em andamento" },
    { curso: "Gestão de Recursos Humanos", status: "Em andamento" },
    { curso: "Técnico em Administração", status: "Concluído" }
  ],
  qualidades: ["Proativa", "Organizada", "Analítica", "Curiosa", "Iniciativa para aprender e criar soluções"],

  experiencia: [
    { area: "Pessoas e integração", itens: ["Integração e onboarding de novos colaboradores", "Organização de treinamentos e calendários"] },
    { area: "Comunicação", itens: ["Comunicação interna e endomarketing", "Acompanhamento de aniversariantes"] },
    { area: "Recrutamento", itens: ["Apoio em processos seletivos", "Triagem de currículos"] },
    { area: "Organização e DP", itens: ["Apoio em atividades de Departamento Pessoal", "Organização de informações e controles administrativos", "Criação e organização de materiais e controles internos"] }
  ],

  /* nivel: deixe "" para não mostrar, ou escreva "Básico", "Intermediário", "Em aprendizado"... */
  ferramentas: [
    { grupo: "Dados e planilhas", itens: [
      { nome: "Excel", nivel: "" }, { nome: "Power BI", nivel: "" }, { nome: "Google Sheets", nivel: "" },
      { nome: "Indicadores e organização de dados", nivel: "" } ] },
    { grupo: "Produtividade", itens: [
      { nome: "Google Workspace", nivel: "" }, { nome: "Word", nivel: "" }, { nome: "PowerPoint", nivel: "" } ] },
    { grupo: "RH e Departamento Pessoal", itens: [
      { nome: "Contmatic", nivel: "" }, { nome: "Domínio", nivel: "" }, { nome: "Gupy", nivel: "" },
      { nome: "Rotinas de RH e DP", nivel: "" } ] }
  ],

  /* NOVO PROJETO: copie um bloco { ... }, cole antes do "]" e troque os textos.
     tipo: "real" (você fez) ou "demo" (estudo demonstrativo).
     link: endereço do projeto, ou "" se não houver. */
  projetos: [
    { tipo: "real", titulo: "Dashboard de Aniversariantes e Custos",
      resumo: "Iniciativa própria: identifiquei a necessidade, coletei e inseri os dados manualmente, defini os indicadores e criei uma solução visual editável.",
      tags: ["Aniversariantes", "Distribuição mensal", "Projeção de custos", "Confirmado × projetado"],
      link: "#projeto-01" },
    { tipo: "demo", titulo: "Indicadores de Recursos Humanos",
      resumo: "Área de estudos sobre turnover, absenteísmo, recrutamento, tempo de contratação, treinamentos, desempenho e engajamento.",
      tags: ["People Analytics", "KPIs"], link: "#projeto-02" },
    { tipo: "demo", titulo: "Análise de Dados e Performance",
      resumo: "Espaço reservado para futuros estudos, análises, gráficos e dashboards.",
      tags: ["Em construção"], link: "#projeto-03" }
  ]
};
