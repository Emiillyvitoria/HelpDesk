# 🎓 HelpDesk Campus

**Sistema de gerenciamento de chamados de suporte técnico em ambientes acadêmicos.**

O HelpDesk Campus é uma aplicação web desenvolvida para facilitar o registro, gerenciamento e acompanhamento de solicitações de suporte técnico em instituições de ensino.

A plataforma busca conectar alunos, técnicos e administradores em um único ambiente, proporcionando maior organização, controle e transparência no atendimento.

---

## 🚧 Status do projeto

**Em desenvolvimento.**

O projeto está sendo desenvolvido gradualmente, priorizando inicialmente as funcionalidades principais, segurança e controle de permissões.

## 🎯 Objetivos

- Centralizar solicitações de suporte técnico.
- Facilitar a comunicação entre alunos e técnicos.
- Organizar o fluxo de atendimento.
- Permitir o acompanhamento dos chamados.
- Implementar controle de acesso conforme o perfil do usuário.

## ⚙️ Funcionalidades

### Implementadas
- [x] Cadastro de usuários.
- [x] Login.
- [x] Criptografia de senhas com bcryptjs.
- [x] Integração com banco de dados SQLite.
- [x] Criação de chamados.
- [x] Listagem de chamados.
- [x] Associação de chamados aos usuários.
- [x] Alteração de status dos chamados.
- [x] Perfis de usuário.

### Em desenvolvimento
- [ ] Autenticação com JWT.
- [ ] Proteção de rotas.
- [ ] Controle de permissões por perfil.
- [ ] Pesquisa e filtros de chamados.
- [ ] Visualização detalhada dos chamados.
- [ ] Dashboard com indicadores.
- [ ] Interface visual responsiva.
- [ ] Gerenciamento administrativo.

## 👥 Perfis de usuário

| Perfil | Descrição |
|---|---|
| ALUNO | Registra e acompanha seus chamados. |
| TECNICO | Visualiza e realiza atendimentos. |
| ADMIN | Gerencia usuários e chamados. |

## 📌 Status dos chamados

- 🟡 `ABERTO`
- 🔵 `EM_ANDAMENTO`
- 🟢 `CONCLUÍDO`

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
- bcryptjs

### Segurança
- JWT (planejado)
- Middleware de autenticação (planejado)
- Controle de acesso por perfil (planejado)

## 📂 Estrutura do projeto

```text
HelpDesk/
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.tsx
│       └── index.css
│
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   └── src/
│       ├── routes/
│       │   ├── usuarios.ts
│       │   └── chamados.ts
│       ├── prisma.ts
│       └── server.ts
│
└── README.md
```

## 💻 Execução do projeto

A aplicação possui duas partes independentes: frontend e backend.

A instalação das dependências e a configuração das variáveis de ambiente serão documentadas nesta seção após a finalização da estrutura de desenvolvimento.

## 🗺️ Roadmap

- [x] Desenvolvimento da estrutura inicial.
- [x] Implementação do cadastro e login.
- [x] Integração com banco de dados.
- [x] Implementação do gerenciamento básico de chamados.
- [ ] Implementação de autenticação JWT.
- [ ] Implementação de permissões.
- [ ] Desenvolvimento das funcionalidades adicionais.
- [ ] Construção da interface visual.
- [ ] Testes e melhorias.
- [ ] Documentação completa.
- [ ] Versão final.

## 🎨 Identidade visual

A identidade visual planejada utiliza tons de roxo e lilás, buscando transmitir modernidade, organização e profissionalismo.

Paleta planejada:

| Cor | Código |
|---|---|
| Roxo principal | `#7C3AED` |
| Roxo escuro | `#211536` |
| Lilás | `#A78BFA` |
| Fundo | `#F8F6FC` |
| Branco | `#FFFFFF` |

## 📚 Objetivo acadêmico

Este projeto também tem como finalidade aplicar conhecimentos de desenvolvimento web, integração entre frontend e backend, bancos de dados, autenticação, segurança e organização de software.

## 👩‍💻 Desenvolvimento

Projeto desenvolvido individualmente como iniciativa acadêmica e de construção de portfólio na área de desenvolvimento de software.

---

**HelpDesk Campus — Tecnologia para organizar e melhorar o atendimento acadêmico.**