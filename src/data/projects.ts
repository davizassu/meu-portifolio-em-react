import { Projeto } from "../types/portfolio";

export const projetos: Projeto[] = [
  {
    slug: "granorte",
    titulo: "GRANORTE",
    tituloCurto: "GRANORTE",
    subtitulo: "Automação Logística & Visão Computacional",
    categoria: "Visão Computacional",
    corDestaque: "rosa",
    icone: "camera",
    resumo:
      "Sistema de visão computacional desenvolvido para modernizar a logística, automatizando a identificação de placas e cargas de caminhões.",
    destaque: "✦ Ideação da lógica do produto & Pitch final",
    desafio:
      "O fluxo logístico dependia de triagem 100% manual. Operadores precisavam monitorar visualmente cada caminhão, anotar placas e tipos de material, gerando lentidão e margem de erro no controle da frota.",
    solucao:
      "Idealizamos um sistema inteligente de câmeras. A visão computacional captura as informações na portaria e as envia para um banco de dados estruturado, cruzando a placa do veículo com o tipo de carga automaticamente.",
    impacto:
      "Atuei na concepção da arquitetura da solução e na tradução técnica para o negócio. Estruturei e apresentei o Pitch final, comunicando de forma clara como o sistema reduziria custos e gargalos operacionais.",
    tecnologias: [
      { nome: "Python", cor: "rosa" },
      { nome: "Visão Computacional", cor: "rosa" },
      { nome: "SQL & Banco Relacional", cor: "ciano" },
      { nome: "Arquitetura de Solução", cor: "azul" },
      { nome: "Pitch de Produto", cor: "roxo" },
    ],
  },
  {
    slug: "grupo-sao-paulo",
    titulo: "GRUPO SÃO PAULO",
    tituloCurto: "GRUPO SP",
    subtitulo: "Plataforma Web & Assistente Virtual",
    categoria: "Chatbot & Web",
    corDestaque: "roxo",
    icone: "bot",
    resumo:
      "Plataforma web integrada com assistente virtual (chatbot) inteligente para otimizar a escolha e locação de espaços corporativos.",
    destaque: "✦ Brainstorming das funcionalidades & Defesa do projeto",
    desafio:
      "Clientes buscando espaços corporativos para locação enfrentavam dificuldades para encontrar o ambiente ideal devido à falta de filtros precisos e atendimento imediato no site.",
    solucao:
      "Desenvolvimento de um portal web com chatbot interativo embutido. O bot guia o usuário através de perguntas estratégicas, mapeando suas necessidades (tamanho, localização, infraestrutura) e sugerindo o espaço perfeito em tempo real.",
    impacto:
      "Fui responsável pelo brainstorming inicial da lógica conversacional do bot e pela estruturação de como a plataforma seria vendida ao cliente. Defendi o projeto no Pitch final, destacando o ganho na experiência do usuário e agilidade na locação.",
    tecnologias: [
      { nome: "JavaScript", cor: "azul" },
      { nome: "Chatbot Conversacional", cor: "roxo" },
      { nome: "UX & Ideação", cor: "rosa" },
      { nome: "Levantamento de Requisitos", cor: "ciano" },
      { nome: "Defesa & Estratégia", cor: "roxo" },
    ],
  },
];
