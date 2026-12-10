# Portfólio & Catálogo Tech — Davi Fernandes

> **Deploy Oficial em Produção:** [https://meu-portifolio-em-react-phi.vercel.app](https://meu-portifolio-em-react-phi.vercel.app)

Aplicação web moderna desenvolvida em **React + TypeScript** que reúne meu portfólio profissional de **Engenharia da Computação, Produto & Estratégia** e um catálogo dinâmico de conteúdos técnicos (**Radar Tech**) alimentado em tempo real por uma API pública.

---

## Sobre o Projeto

Este projeto foi concebido para ir além de uma página estática de apresentação: ele funciona como uma **Single Page Application (SPA)** completa, combinando identidade visual autoral, estudos de caso detalhados de projetos reais e consumo assíncrono de dados externos.

### Principais Destaques da Arquitetura

- **Propósito da Aplicação:** Centralizar minha trajetória acadêmica e profissional, minha stack tecnológica e estudos de caso completos (como os projetos **Granorte** de visão computacional logística e **Grupo SP** com plataforma web e chatbot corporativo), conectando visão técnica e estratégia de negócios.
- **Navegação SPA Fluida:** Roteamento client-side com **React Router DOM**, permitindo transições instantâneas sem recarregamento de página entre a Home (`/`), páginas dinâmicas de estudos de caso (`/projetos/:slug`), catálogo de artigos (`/artigos`), leitura detalhada (`/artigos/:id`), página institucional (`/sobre`) e tratamento dedicado para rotas inexistentes (`404`).
- **Integração Dinâmica com API Pública:** O módulo **Radar Tech** consome em tempo real a API REST pública do **DEV Community (`dev.to`)**, oferecendo filtragem por trilhas tecnológicas (*Programação*, *Python*, *JavaScript*, *React*, *IA & Dados*), busca instantânea por título/autor/tag, cancelamento seguro de requisições com `AbortController` e tratamento completo de estados de carregamento (*loading*) e erro.
- **Design Responsivo (Desktop & Mobile):** Interface adaptável construída com **Tailwind CSS**, garantindo legibilidade, contraste e navegação intuitiva com menu mobile dedicado em qualquer resolução de tela.

---

## Link do Deploy Funcional

A aplicação está publicada e disponível gratuitamente em ambiente de produção na **Vercel**, com integração contínua conectada diretamente a este repositório no GitHub:

- **Acesse agora:** [https://meu-portifolio-em-react-phi.vercel.app](https://meu-portifolio-em-react-phi.vercel.app)

---

## Capturas de Tela

### Versão Desktop

**Página Inicial — Hero, Projetos & Destaques da API**

![Versão Desktop](./capturas-de-tela/versao-desktop/Captura%20de%20tela%202026-12-09%20235755.png)

**Radar Tech — Catálogo Dinâmico Integrado à API do DEV Community**

![Versão Desktop](./capturas-de-tela/versao-desktop/Captura%20de%20tela%202026-12-09%20235920.png)

**Estudo de Caso — Detalhamento de Projeto (`/projetos/granorte`)**

![Versão Desktop](./capturas-de-tela/versao-desktop/Captura%20de%20tela%202026-12-09%20235910.png)

**Sobre Mim — Trajetória, Competências & Stack Tecnológica (`/sobre`)**

![Versão Desktop](./capturas-de-tela/versao-desktop/Captura%20de%20tela%202026-12-09%20235901.png)

---

### Versão Mobile

**Página Inicial (Mobile)**

![Versão Mobile](./capturas-de-tela/versao-mobile/meu-portifolio-em-react-phi.vercel.app_(iPhone%2016%20Pro%20Max).png)

**Radar Tech — Consumo de API REST (Mobile)**

![Versão Mobile](./capturas-de-tela/versao-mobile/meu-portifolio-em-react-phi.vercel.app_artigos(iPhone%2016%20Pro%20Max).png)

**Estudo de Caso — Projeto Granorte (Mobile)**

![Versão Mobile](./capturas-de-tela/versao-mobile/meu-portifolio-em-react-phi.vercel.app_projetos_granorte(iPhone%2016%20Pro%20Max).png)

**Sobre Mim — Perfil Profissional (Mobile)**

![Versão Mobile](./capturas-de-tela/versao-mobile/meu-portifolio-em-react-phi.vercel.app_sobre(iPhone%2016%20Pro%20Max).png)

**Sobre Mim — Stack & Ferramentas (Mobile)**

![Versão Mobile](./capturas-de-tela/versao-mobile/meu-portifolio-em-react-phi.vercel.app_sobre(iPhone%2016%20Pro%20Max)%20(1).png)

---

## Tecnologias Utilizadas

- **React 19** — Construção declarativa da interface baseada em componentes reutilizáveis e gerenciamento de estado/efeitos com Hooks (`useState`, `useEffect`, `useMemo`, `useCallback`).
- **TypeScript** — Tipagem estática de propriedades, estados e contratos de retorno da API, elevando a segurança e a manutenibilidade do código.
- **Vite** — Ferramenta de build e servidor de desenvolvimento ultrarrápido com *Hot Module Replacement (HMR)*.
- **Tailwind CSS v4** — Estilização utilitária moderna, responsiva e consistente com tema escuro personalizado.
- **React Router DOM v7** — Gerenciamento de rotas dinâmicas, parâmetros de URL e navegação SPA sem recarregamento de página.
- **Consumo de API REST (DEV Community API)** — Integração HTTP assíncrona via `fetch` nativo com a API pública `https://dev.to/api/articles`.
- **Vercel** — Hospedagem em nuvem, configuração de rewrite para rotas SPA (`vercel.json`) e deploy contínuo (CI/CD) integrado ao GitHub.

---

## Como Rodar o Projeto Localmente

Pré-requisitos: ter o **Node.js** (versão 18 ou superior) e o **Git** instalados em sua máquina.

1. **Clone o repositório:**

```bash
git clone https://github.com/davizassu/meu-portifolio-em-react.git
```

2. **Acesse a pasta do projeto:**

```bash
cd meu-portifolio-em-react
```

3. **Instale as dependências:**

```bash
npm install
```

4. **Inicie o servidor de desenvolvimento:**

```bash
npm run dev
```

5. **Abra no navegador:** acesse o endereço local exibido no terminal (por padrão, `http://localhost:5173`).

---

## Reflexão

### Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor?

Código que vive apenas na máquina local resolve um exercício acadêmico, mas não comunica valor ao mercado. Quando um projeto é **publicado em produção** com uma URL acessível e **documentado com clareza**, ele deixa de ser apenas um conjunto de arquivos e passa a ser uma prova concreta de entrega de ponta a ponta: demonstra que o desenvolvedor sabe estruturar uma arquitetura moderna, lidar com estados assíncronos reais, configurar build e roteamento em produção (como rewrites de SPA na Vercel), versionar seu histórico de forma limpa e sustentar uma aplicação funcionando fora do ambiente controlado do `localhost`. Além disso, documentar um projeto obriga o próprio autor a enxergar o software sob a ótica de quem vai utilizá-lo ou mantê-lo — maturidade essencial para atuar em equipes reais de engenharia e produto.

### Por que o README é a primeira coisa que um recrutador lê?

Em processos seletivos de tecnologia, recrutadores e lideranças técnicas avaliam dezenas de perfis em poucos minutos e raramente têm tempo para clonar repositórios, instalar dependências e decifrar pastas de código às cegas logo na triagem inicial. O `README.md` funciona como a **porta de entrada e o pitch executivo do projeto**: em segundos, ele revela o contexto do problema resolvido, mostra o link do deploy ao vivo, antecipa a experiência visual por meio de capturas de tela em diferentes dispositivos e explicita as decisões tecnológicas adotadas. Mais do que descrever código, um bom README evidencia **capacidade de comunicação técnica, organização, empatia com o leitor e atenção aos detalhes** — habilidades que diferenciam quem apenas escreve sintaxe de quem constrói soluções compreensíveis, escaláveis e prontas para colaboração.

---

Desenvolvido por **Davi Fernandes** • [Portfólio Online](https://meu-portifolio-em-react-phi.vercel.app) • [GitHub](https://github.com/davizassu)
