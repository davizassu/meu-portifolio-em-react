import type { ProjectCaseStudy } from "../types/portfolio";

export const projectsData: ProjectCaseStudy[] = [
  {
    slug: "granorte",
    title: "GRANORTE",
    shortTitle: "GRANORTE",
    subtitle: "Automação Logística & Visão Computacional",
    category: "Visão Computacional",
    accentColor: "pink",
    iconName: "camera",
    summary:
      "Sistema de visão computacional desenvolvido para modernizar a logística, automatizando a identificação de placas e cargas de caminhões.",
    highlight: "✦ Ideação da lógica do produto & Pitch final",
    challenge:
      "O fluxo logístico dependia de triagem 100% manual. Operadores precisavam monitorar visualmente cada caminhão, anotar placas e tipos de material, gerando lentidão e margem de erro no controle da frota.",
    solution:
      "Idealizamos um sistema inteligente de câmeras. A visão computacional captura as informações na portaria e as envia para um banco de dados estruturado, cruzando a placa do veículo com o tipo de carga automaticamente.",
    impact:
      "Atuei na concepção da arquitetura da solução e na tradução técnica para o negócio. Estruturei e apresentei o Pitch final, comunicando de forma clara como o sistema reduziria custos e gargalos operacionais.",
    technologies: [
      { label: "Python", color: "pink" },
      { label: "Visão Computacional", color: "pink" },
      { label: "SQL & Banco Relacional", color: "cyan" },
      { label: "Arquitetura de Solução", color: "blue" },
      { label: "Pitch de Produto", color: "purple" },
    ],
  },
  {
    slug: "grupo-sao-paulo",
    title: "GRUPO SÃO PAULO",
    shortTitle: "GRUPO SP",
    subtitle: "Plataforma Web & Assistente Virtual",
    category: "Chatbot & Web",
    accentColor: "purple",
    iconName: "bot",
    summary:
      "Plataforma web integrada com assistente virtual (chatbot) inteligente para otimizar a escolha e locação de espaços corporativos.",
    highlight: "✦ Brainstorming das funcionalidades & Defesa do projeto",
    challenge:
      "Clientes buscando espaços corporativos para locação enfrentavam dificuldades para encontrar o ambiente ideal devido à falta de filtros precisos e atendimento imediato no site.",
    solution:
      "Desenvolvimento de um portal web com chatbot interativo embutido. O bot guia o usuário através de perguntas estratégicas, mapeando suas necessidades (tamanho, localização, infraestrutura) e sugerindo o espaço perfeito em tempo real.",
    impact:
      "Fui responsável pelo brainstorming inicial da lógica conversacional do bot e pela estruturação de como a plataforma seria vendida ao cliente. Defendi o projeto no Pitch final, destacando o ganho na experiência do usuário e agilidade na locação.",
    technologies: [
      { label: "JavaScript", color: "blue" },
      { label: "Chatbot Conversacional", color: "purple" },
      { label: "UX & Ideação", color: "pink" },
      { label: "Levantamento de Requisitos", color: "cyan" },
      { label: "Defesa & Estratégia", color: "purple" },
    ],
  },
];
