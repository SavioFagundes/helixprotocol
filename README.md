# Portfólio de Dados - Sávio Fagundes

Portfólio profissional desenvolvido com Next.js, React, Tailwind CSS, Framer Motion e Chart.js para apresentar atuação em Data Science, Business Intelligence, Engenharia de Dados, Cloud e Engenharia de Software.

## Visão geral

O projeto foi estruturado para comunicar:

- posicionamento profissional em Data Science, BI e Engenharia de Dados
- experiência com Python, SQL, Power BI, ETL, AWS, Spark e Data Governance
- projetos orientados a impacto, modernização digital e suporte à decisão
- certificações com links públicos para credenciais no LinkedIn
- identidade visual tech com fundo interativo e animações suaves

## Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Chart.js

## Estrutura do projeto

```text
.
|-- components/
|-- data/
|-- hooks/
|-- pages/
|-- public/
|-- styles/
|-- package.json
|-- tailwind.config.js
|-- tsconfig.json
```

## Como instalar

Clone o repositório:

```bash
git clone https://github.com/SavioFagundes/portfoliodados.git
cd portfoliodados
```

Instale as dependências:

```bash
npm install
```

## Como visualizar localmente

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Depois abra no navegador:

```text
http://localhost:3000
```

Se a porta `3000` estiver ocupada, o Next.js usará outra porta automaticamente, por exemplo `3001` ou `3002`.

## Como gerar build de produção

```bash
npm run build
npm run start
```

## Onde editar o conteúdo

Os textos, links e certificações ficam centralizados em:

- `data/portfolioData.ts`

As principais seções ficam em:

- `components/HeroSection.tsx`
- `components/AboutSection.tsx`
- `components/StackSection.tsx`
- `components/ProjectsSection.tsx`
- `components/ArchitectureSection.tsx`
- `components/ExperienceSection.tsx`
- `components/CertificationsSection.tsx`
- `components/ContactSection.tsx`

## Personalização rápida

Edite `data/portfolioData.ts` para atualizar:

- nome e headline profissional
- links de contato
- experiências e projetos
- certificações
- palavras-chave de SEO

## Certificações

A seção de certificações foi configurada para abrir as credenciais diretamente no LinkedIn em nova aba.

## Deploy

O projeto está pronto para deploy em plataformas como:

- Vercel
- Netlify

Para Vercel, basta importar o repositório e usar a configuração padrão de projeto Next.js.

## Observações

- O modo escuro está habilitado com alternância no topo da interface.
- O fundo do hero usa uma ambientação visual interativa com nós e conexões animadas.
- O conteúdo foi adaptado para refletir o posicionamento profissional de Sávio Fagundes.
