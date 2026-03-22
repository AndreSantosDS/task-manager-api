# Task Manager API

API RESTful para gerenciamento de tarefas organizadas por projetos, com autenticação via JWT.

## 🚀 Tecnologias

- **Node.js** com **TypeScript**
- **Express 5**
- **Prisma ORM** + **MySQL**
- **JWT** (autenticação via cookie)
- **bcrypt** (hash de senhas)

## 📁 Estrutura do Projeto

```
src/
├── app.ts                  # Configuração do Express e rotas
├── server.ts               # Inicialização do servidor
├── config/                 # Configurações gerais (ex: JWT)
└── modules/
    ├── middlewares/
    │   └── auth.middleware.ts
    ├── user/
    │   ├── user.routes.ts
    │   ├── user.controller.ts
    │   └── user.service.ts
    ├── project/
    │   ├── project.routes.ts
    │   ├── project.controller.ts
    │   └── project.service.ts
    └── task/
        ├── task.routes.ts
        ├── task.controller.ts
        └── task.service.ts
```

## 🗄️ Modelo de Dados

```
User
 └── Project (1:N)
      └── Task (1:N)
```

### User
| Campo     | Tipo     | Descrição                      |
|-----------|----------|--------------------------------|
| name      | String   | Nome do usuário                |
| email     | String   | E-mail único                   |
| password  | String   | Senha (armazenada com hash)    |

### Project
| Campo  | Tipo   | Descrição                         |
|--------|--------|-----------------------------------|
| name   | String | Nome do projeto                   |
| userId | String | Referência ao usuário dono        |

### Task
| Campo       | Tipo       | Descrição                          |
|-------------|------------|------------------------------------|
| title       | String     | Título da tarefa                   |
| description | String?    | Descrição opcional                 |
| status      | Enum       | `TODO` \| `DOING` \| `DONE`        |
| priority    | Enum       | `LOW` \| `MEDIUM` \| `HIGH`        |
| dueDate     | DateTime?  | Data de vencimento (opcional)      |

## ⚙️ Pré-requisitos

- Node.js 18+
- MySQL rodando localmente

## 🛠️ Instalação e Configuração

1. **Clone o repositório e instale as dependências:**

```bash
git clone <url-do-repositorio>
cd task-manager-api
npm install
```

2. **Configure as variáveis de ambiente:**

Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE_URL="mysql://usuario:senha@localhost:3306/task_manager"
JWT_SECRET="seu_segredo_aqui"
```

3. **Execute as migrations do banco de dados:**

```bash
npx prisma migrate dev
```

4. **Inicie o servidor em modo desenvolvimento:**

```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3000` (ou a porta configurada).

## 📌 Endpoints

### Usuários

| Método | Rota              | Descrição              | Auth |
|--------|-------------------|------------------------|------|
| POST   | `/users/register` | Cadastrar novo usuário | ❌   |
| POST   | `/users/login`    | Autenticar usuário     | ❌   |

### Projetos

| Método | Rota        | Descrição                    | Auth |
|--------|-------------|------------------------------|------|
| POST   | `/projects` | Criar novo projeto           | ✅   |
| GET    | `/projects` | Listar projetos do usuário   | ✅   |

### Tarefas

| Método | Rota                    | Descrição                        | Auth |
|--------|-------------------------|----------------------------------|------|
| POST   | `/tasks/:projectId`     | Criar tarefa em um projeto       | ✅   |
| GET    | `/tasks`                | Listar todas as tarefas          | ✅   |
| PATCH  | `/tasks/:id`            | Atualizar tarefa (status, etc.)  | ✅   |
| DELETE | `/tasks/:id`            | Deletar tarefa                   | ✅   |

> ✅ Requer autenticação via cookie JWT (`Authorization`).

## 🔐 Autenticação

O login retorna um token JWT armazenado em cookie. As rotas protegidas utilizam o middleware `authMiddleware` para validar o token automaticamente.

## 📜 Scripts

| Comando       | Descrição                        |
|---------------|----------------------------------|
| `npm run dev` | Inicia o servidor com hot-reload |
