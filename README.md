📄 Read this README in:
- 🇧🇷 [Português](#-versão-em-português)
- 🇺🇸 [English](#-english-version)s


## 🇧🇷 Versão em Português

# 🚀 Projeto Âncora – Backend

Este repositório contém o **backend do Projeto Âncora**, uma API REST desenvolvida com foco em **boas práticas de mercado**, **arquitetura limpa** e **prontidão para produção**. O projeto foi pensado como peça de portfólio profissional, demonstrando domínio prático em backend moderno com Node.js.

---

## 🎯 Objetivo do Projeto

O objetivo deste projeto é demonstrar:

* Construção de uma API REST escalável
* Uso profissional de TypeScript
* Autenticação segura com JWT
* Persistência de dados com PostgreSQL
* Integração com ORM (Prisma)
* Organização de código baseada em responsabilidades
* Testes automatizados

---

## 🧱 Stack Utilizada

* **Node.js** – Ambiente de execução
* **Express** – Framework web
* **TypeScript** – Tipagem estática
* **PostgreSQL** – Banco de dados relacional
* **Prisma ORM (v6)** – Mapeamento objeto-relacional
* **JWT** – Autenticação
* **Bcrypt** – Hash de senhas
* **Jest** – Testes unitários

---

## 📁 Arquitetura de Pastas

```
src/
├── app.ts                # Configuração principal do Express
├── server.ts             # Inicialização do servidor
├── routes/               # Rotas globais da aplicação
├── users/                # Módulo de usuários
│   ├── user.routes.ts
│   ├── user.controller.ts
│   ├── user.service.ts
│   └── user.repository.ts
├── middlewares/          # Middlewares (auth, erros, etc.)
├── shared/
│   ├── config/           # Configurações (env, prisma)
│   └── utils/            # Funções utilitárias
└── tests/                # Testes automatizados
```

📌 Essa estrutura segue o princípio de **separação de responsabilidades**, facilitando manutenção e escalabilidade.

---

## 🔐 Autenticação

A autenticação é baseada em **JWT (JSON Web Token)**:

* Login gera um token assinado
* Rotas protegidas utilizam middleware de autenticação
* Tokens inválidos ou expirados são rejeitados

As senhas são armazenadas utilizando **hash com bcrypt**, garantindo segurança dos dados sensíveis.

---

## 🧪 Testes Automatizados

O projeto utiliza **Jest** para testes unitários.

Exemplos de testes implementados:

* Middleware de autenticação
* Validação de token JWT
* Fluxos de erro

Comando para rodar os testes:

```bash
npm run test
```

---

## ⚙️ Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```
PORT=3333
DATABASE_URL=postgresql://user:password@localhost:5432/database
JWT_SECRET=sua_chave_secreta
JWT_EXPIRES_IN=1d
```

---

## ▶️ Como Executar o Projeto

```bash
# instalar dependências
npm install

# gerar client do prisma
npx prisma generate

# rodar migrations
npx prisma migrate dev

# iniciar servidor em desenvolvimento
npm run dev
```

A API estará disponível em:

```
http://localhost:3333
```

---

## Exemplos de Endpoints

🔹Criar usuário

POST /users
```
{
  "name": "John Doe",
  "email": "john.doe@email.com",
  "password": "123456",
  "role": "USER"
}
```
🔹 Login

POST /auth/login
```
{
  "email": "john.doe@email.com",
  "password": "123456"
}
```

🔹Resposta:
```
{
  "token": "jwt_token_here"
}
```

## 🧠 Decisões Técnicas Importantes

* **Prisma v6** foi escolhido por ser a versão estável e amplamente adotada em aplicações Node.js tradicionais.
* Uso de **TypeScript estrito** para reduzir erros em runtime.
* Arquitetura modular visando crescimento futuro.

---

## 📌 Status do Projeto

✔ Estrutura base concluída
✔ Autenticação implementada
✔ Banco de dados integrado
✔ Testes unitários iniciais

🔜 Próximos passos:

* Paginação
* Refresh token
* Deploy

---

## 👤 Autor

**Lorenzo Ribeiro**
Desenvolvedor Full Stack

---

Se este projeto te ajudou ou serviu de inspiração, fique à vontade para deixar uma ⭐ no repositório.

---

## 🇺🇸 English Version

# Projeto Âncora – Back-end

REST API developed with a strong focus on **software engineering best practices**, **modular architecture**, and **security**, simulating a real-world **production-ready full stack environment**.

---

## 🚀 Technologies Used

* Node.js
* Express
* TypeScript
* JWT (JSON Web Token)
* Jest
* PostgreSQL
* Prisma ORM

---

## 🧠 Architecture Overview

The project was designed following **separation of concerns principles**, aiming for **scalability**, **testability**, and **long-term maintainability**.

The application is organized into **modules**, where each module is responsible for its own business domain, reducing coupling and enabling easier system evolution.

### Key Technical Decisions

* **TypeScript** adoption to improve type safety, readability, and runtime reliability
* **Service layer** to centralize business rules
* **Repository layer** to abstract data access
* **Authentication middleware** fully decoupled from business logic
* Centralized error handling
* **Unit tests** with isolated dependencies (mocks)

---

## 🔐 Authentication and Security

Authentication is handled using **JWT (JSON Web Token)**.

### Authentication flow:

1. The user performs login
2. Credentials are validated
3. A JWT token is generated
4. The token is sent through the `Authorization` header
5. A middleware validates the token before allowing access to protected routes

Passwords are securely stored using **hashed encryption**, ensuring sensitive data protection.

---

## 📁 Folder Structure

```
src/
├── app.ts
├── server.ts
├── routes/
├── modules/
│   └── users/
│       ├── user.controller.ts
│       ├── user.service.ts
│       ├── user.repository.ts
│       ├── user.routes.ts
│       └── __tests__/
├── middlewares/
├── shared/
│   ├── config/
│   └── utils/
```

This structure promotes code readability and allows new modules to be added without impacting the existing architecture.

---

## ▶️ Running the Project

### Prerequisites

* Node.js installed
* PostgreSQL database configured

### Steps

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```
3. Configure the `.env` file based on `.env.example`
4. Run database migrations:

   ```bash
   npx prisma migrate dev
   ```
5. Start the development server:

   ```bash
   npm run dev
   ```

---

## Endpoint examples

🔹Create user

POST /users
```
{
  "name": "John Doe",
  "email": "john.doe@email.com",
  "password": "123456",
  "role": "USER"
}
```
🔹 Login

POST /auth/login
```
{
  "email": "john.doe@email.com",
  "password": "123456"
}
```

🔹Response:
```
{
  "token": "jwt_token_here"
}
```


## 🧪 Tests

The project includes **unit tests** using **Jest**, covering:

* Business rules
* Authentication
* Middlewares

To run the tests:

```bash
npm test
```

---

## 📈 Future Improvements

* Integration tests
* Role-based access control (RBAC)
* Caching with Redis
* Dockerization
* CI/CD with GitHub Actions

---

## 👤 Author

**Lorenzo Ribeiro**
Full Stack Developer
