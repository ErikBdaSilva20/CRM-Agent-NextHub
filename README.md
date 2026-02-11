# 🚀 CRM Master Agent - Gestão Inteligente de Clientes

O **CRM Master Agent** é uma plataforma full-stack de última geração projetada para oferecer uma experiência premium na gestão de clientes, leads e oportunidades de vendas. Desenvolvido com as tecnologias mais modernas do ecossistema React, este projeto serve como um "Frontend-First Prototype", onde toda a interface, estados de carregamento e lógica de interação estão prontos, aguardando apenas a conexão final com o banco de dados.

## 🌟 Destaques do Projeto

- **Arquitetura Modular**: Pronta para produção, com separação clara entre componentes de UI, lógica de negócios (Server Actions) e gerenciamento de estado (TanStack Query).
- **Mock-to-Prisma Ready**: Os dados são mockados seguindo rigorosamente as tipagens do Prisma, permitindo uma transição suave para um backend real (Postgres/Supabase/Neon).
- **Design de Alto Nível**: Interface moderna e responsiva construída com **shadcn/ui** e **Tailwind CSS**, focada em UX e produtividade.
- **Visualização de Dados**: Dashboards interativos e relatórios detalhados utilizando **Recharts**.

## 🛠️ Stack Tecnológica

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **Estilização**: [Tailwind CSS](https://tailwindcss.com/)
- **Componentes**: [shadcn/ui](https://ui.shadcn.com/)
- **Gestão de Dados**: [TanStack Query (v5)](https://tanstack.com/query/latest)
- **Ações de Servidor**: Next.js Server Actions
- **Ícones**: [Lucide React](https://lucide.dev/)
- **Gráficos**: [Recharts](https://recharts.org/)
- **Notificações**: [Sonner](https://react-hot-toast.com/sonner)

## 📋 Funcionalidades Implementadas

- [x] **Autenticação Simulada**: Página de login com feedback visual.
- [x] **Dashboard Geral**: KPI cards, gráficos de receita e feed de atividades recentes.
- [x] **Gestão de Clientes**: Lista completa com filtros, busca e página de detalhes 360º.
- [x] **Pipeline de Vendas**: Kanban visual (Funil de Vendas) para acompanhamento de oportunidades.
- [x] **Gestão de Leads**: Sistema de captura e qualificação de potenciais clientes.
- [x] **Tarefas e Agenda**: Controle de pendências com prioridades e vinculação a clientes.
- [x] **Relatórios**: Análise de conversão e origem de leads.
- [x] **Configurações**: Gerenciamento de perfil e preferências.

## 🚀 Como Começar

Siga as instruções abaixo para rodar o projeto localmente em sua máquina.

### Pré-requisitos

- Node.js (v18.0.0 ou superior)
- npm, yarn ou pnpm

### Instalação

1. **Clone o repositório**:

   ```bash
   git clone https://github.com/seu-usuario/crm-master-agent.git
   cd crm-master-agent
   ```

2. **Instale as dependências**:

   ```bash
   npm install
   # ou
   pnpm install
   # ou
   yarn install
   ```

3. **Inicie o servidor de desenvolvimento**:

   ```bash
   npm run dev
   # ou
   pnpm dev
   ```

4. **Acesse a aplicação**:
   Abra o seu navegador em [http://localhost:3000](http://localhost:3000).

## 📂 Estrutura de Pastas

```text
src/
├── app/              # Rotas e Páginas (App Router)
│   ├── (dashboard)/  # Rotas protegidas (Dashboard, Clientes, etc)
│   ├── actions/      # Server Actions (Onde o backend será conectado)
│   └── login/        # Autenticação
├── components/       # Componentes React
│   ├── ui/           # Design System (shadcn/ui)
│   └── ...           # Componentes de negócio
├── hooks/            # Custom Hooks
├── lib/              # Utilitários e Mock Data
├── providers/        # Context Providers (Query, Theme, etc)
└── types/            # Definições de tipos TypeScript/Prisma
```

## 🔌 Conectando ao Backend Real

Este projeto foi estruturado para que a integração com o backend seja o mais simples possível:

1. **Banco de Dados**: Configure seu banco no Prisma (`schema.prisma`).
2. **Server Actions**: No arquivo `src/app/actions/crm-actions.ts`, substitua as constantes de mock pelas chamadas do Prisma.
   - _Exemplo_: Substitua `return MOCK_CUSTOMERS` por `return await prisma.customer.findMany()`.
3. **Autenticação**: Configure o [NextAuth.js](https://next-auth.js.org/) ou [BetterAuth](https://www.better-auth.com/) no arquivo de login.

---

Desenvolvido com ❤️ por Antigravity.
