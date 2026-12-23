# 💜 HelpDesk Campus

Sistema web de gerenciamento de chamados técnicos, desenvolvido para organizar solicitações de suporte e facilitar o acompanhamento dos atendimentos.

## 📌 Sobre o projeto

O HelpDesk Campus é um projeto Full Stack que simula uma central de atendimento técnico. A aplicação permite que usuários realizem cadastros, abram chamados e acompanhem suas solicitações, enquanto técnicos podem visualizar e atualizar o andamento dos atendimentos.

## 🚀 Funcionalidades

- [x] Cadastro de usuários
- [x] Login
- [x] Abertura de chamados
- [x] Definição de categoria e prioridade
- [x] Listagem de chamados
- [x] Acompanhamento de status
- [x] Atualização de status pelo perfil técnico
- [x] Dashboard com indicadores
- [x] Interface responsiva com identidade visual personalizada

## 🛠️ Tecnologias utilizadas

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router
- Lucide React

### Backend
- Node.js
- Express
- TypeScript
- Prisma ORM
- SQLite
- Bcryptjs

## 📂 Estrutura do projeto

```text
HelpDesk/
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── services/
│
└── backend/
    ├── prisma/
    └── src/
        └── routes/
```

## ▶️ Como executar

### Backend

```bash
cd backend
npm install
npx prisma migrate dev
npm run dev
```

### Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

## 🎯 Objetivo de aprendizagem

Este projeto foi desenvolvido com o propósito de praticar desenvolvimento Full Stack, integração entre aplicações, criação de APIs REST, persistência de dados e construção de interfaces web.

## 📌 Status

**Etapa principal de desenvolvimento concluída.**

Projeto acadêmico e de portfólio, sujeito a melhorias e evoluções futuras.

---

Desenvolvido como parte da minha jornada de aprendizado em desenvolvimento de software. 💜