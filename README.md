# Sistema de Gerenciamento de Hotel

Sistema completo de gerenciamento de hotel desenvolvido como Projeto 2 da disciplina Programação Web 2. A aplicação integra back-end em Node.js com front-end em React, oferecendo funcionalidades completas de CRUD para Clientes, Quartos e Reservas, além de autenticação JWT.

## 🚀 Tecnologias

### Back-End
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **Sequelize** - ORM para banco de dados
- **PostgreSQL** - Banco de dados relacional
- **JWT** - Autenticação por tokens
- **bcryptjs** - Criptografia de senhas

### Front-End
- **React** - Biblioteca JavaScript
- **Vite** - Build tool e dev server
- **React Router** - Roteamento
- **Axios** - Cliente HTTP
- **CSS Modules** - Estilização modular

## 📋 Funcionalidades

- ✅ **Autenticação de Usuários**: Login e registro com JWT
- ✅ **Gerenciamento de Clientes**: CRUD completo
- ✅ **Gerenciamento de Quartos**: CRUD com controle de disponibilidade
- ✅ **Gerenciamento de Reservas**: CRUD com cálculo automático de valores
- ✅ **Dashboard**: Visão geral do sistema com estatísticas
- ✅ **Rotas Protegidas**: Acesso restrito com autenticação
- ✅ **Interface Responsiva**: Design moderno e adaptável

## 📦 Instalação

### Pré-requisitos
- Node.js (v16 ou superior)
- PostgreSQL (v12 ou superior) **OU** Docker e Docker Compose
- npm ou yarn

### Opção 1: Usando Docker Compose (Recomendado)

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd web2
```

2. **Inicie o banco de dados com Docker**
```bash
docker-compose up -d
```

3. **Instale as dependências do back-end**
```bash
npm install
```

4. **Instale as dependências do front-end**
```bash
cd frontend
npm install
cd ..
```

5. **Configure o arquivo .env**

Crie um arquivo `.env` na raiz do projeto:

```env
DB_NAME=hotel_db
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=seu_secret_key_aqui_muito_seguro
PORT=5000
NODE_ENV=development
```

**Nota**: Com Docker Compose, as credenciais padrão são `postgres/postgres`. Veja `DOCKER.md` para mais detalhes.

### Opção 2: PostgreSQL Local

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd web2
```

2. **Instale as dependências do back-end**
```bash
npm install
```

3. **Instale as dependências do front-end**
```bash
cd frontend
npm install
cd ..
```

4. **Configure o banco de dados**

Crie um arquivo `.env` na raiz do projeto:

```env
DB_NAME=hotel_db
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=seu_secret_key_aqui_muito_seguro
PORT=5000
NODE_ENV=development
```

5. **Crie o banco de dados PostgreSQL**
```sql
CREATE DATABASE hotel_db;
```

6. **Inicie o servidor back-end**
```bash
npm run server
```

7. **Em outro terminal, inicie o front-end**
```bash
cd frontend
npm run dev
```

8. **Acesse a aplicação**
- Front-end: http://localhost:3000
- Back-end API: http://localhost:5000

> 💡 **Dica**: Se estiver usando Docker Compose, o banco de dados já estará rodando. Para mais informações sobre Docker, consulte o arquivo `DOCKER.md`.

## 🎯 Uso

### Primeiro Acesso

1. Acesse a aplicação em http://localhost:3000
2. Clique em "Não tem uma conta? Registre-se"
3. Preencha os dados e crie sua conta
4. Faça login com suas credenciais

### Funcionalidades Principais

#### Clientes
- Visualize todos os clientes cadastrados
- Adicione novos clientes
- Edite informações de clientes existentes
- Exclua clientes (apenas se não houver reservas)

#### Quartos
- Gerencie quartos do hotel
- Defina tipo, capacidade e valor da diária
- Controle disponibilidade
- Visualize todos os quartos cadastrados

#### Reservas
- Crie novas reservas associando cliente e quarto
- O sistema calcula automaticamente o valor total
- Verifica disponibilidade do quarto no período
- Gerencie status das reservas (Confirmada, Cancelada, Concluída)

## 📁 Estrutura do Projeto

```
web2/
├── backend/
│   ├── config/
│   │   └── database.js          # Configuração do Sequelize
│   ├── controllers/
│   │   ├── authController.js    # Autenticação
│   │   ├── clienteController.js # CRUD Clientes
│   │   ├── quartoController.js  # CRUD Quartos
│   │   └── reservaController.js # CRUD Reservas
│   ├── middleware/
│   │   └── auth.js              # Middleware de autenticação
│   ├── models/
│   │   ├── User.js              # Modelo de Usuário
│   │   ├── Cliente.js           # Modelo de Cliente
│   │   ├── Quarto.js            # Modelo de Quarto
│   │   ├── Reserva.js           # Modelo de Reserva
│   │   └── index.js             # Relacionamentos
│   ├── routes/
│   │   ├── authRoutes.js        # Rotas de autenticação
│   │   ├── clienteRoutes.js     # Rotas de clientes
│   │   ├── quartoRoutes.js      # Rotas de quartos
│   │   └── reservaRoutes.js     # Rotas de reservas
│   └── server.js                # Servidor Express
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Layout.jsx       # Layout principal
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Context de autenticação
│   │   ├── pages/
│   │   │   ├── Login.jsx        # Página de login
│   │   │   ├── Dashboard.jsx    # Dashboard
│   │   │   ├── Clientes.jsx     # Gerenciamento de clientes
│   │   │   ├── Quartos.jsx      # Gerenciamento de quartos
│   │   │   └── Reservas.jsx     # Gerenciamento de reservas
│   │   ├── services/
│   │   │   └── api.js           # Configuração do Axios
│   │   ├── App.jsx              # Componente principal
│   │   └── main.jsx             # Entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .env.example                 # Exemplo de variáveis de ambiente
├── .gitignore
├── package.json                 # Dependências do back-end
└── README.md
```

## 🔐 Segurança

- Senhas são criptografadas com bcryptjs
- Autenticação JWT com tokens expiráveis
- Rotas protegidas com middleware de autenticação
- Validação de dados no back-end
- Interceptor Axios para renovação de token

## 🧪 Testando a API

Você pode testar a API usando ferramentas como Insomnia ou Postman:

### Endpoints Principais

#### Autenticação
- `POST /api/auth/register` - Registrar novo usuário
- `POST /api/auth/login` - Fazer login

#### Clientes
- `GET /api/clientes` - Listar todos os clientes
- `GET /api/clientes/:id` - Buscar cliente por ID
- `POST /api/clientes` - Criar novo cliente
- `PUT /api/clientes/:id` - Atualizar cliente
- `DELETE /api/clientes/:id` - Excluir cliente

#### Quartos
- `GET /api/quartos` - Listar todos os quartos
- `GET /api/quartos/:id` - Buscar quarto por ID
- `POST /api/quartos` - Criar novo quarto
- `PUT /api/quartos/:id` - Atualizar quarto
- `DELETE /api/quartos/:id` - Excluir quarto

#### Reservas
- `GET /api/reservas` - Listar todas as reservas
- `GET /api/reservas/:id` - Buscar reserva por ID
- `POST /api/reservas` - Criar nova reserva
- `PUT /api/reservas/:id` - Atualizar reserva
- `DELETE /api/reservas/:id` - Excluir reserva

**Nota**: Todas as rotas (exceto `/api/auth/*`) requerem autenticação. Inclua o header:
```
Authorization: Bearer <seu_token>
```

## 📝 Scripts Disponíveis

### Back-End
- `npm run server` - Inicia o servidor em modo desenvolvimento
- `npm run dev` - Inicia back-end e front-end simultaneamente

### Front-End
- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm run preview` - Preview do build de produção

## 🤝 Contribuindo

Este é um projeto acadêmico desenvolvido para a disciplina Programação Web 2.

## 📄 Licença

Este projeto é de uso acadêmico.

## 👨‍💻 Autor

Desenvolvido como Projeto 2 da disciplina Programação Web 2.

---

**Desenvolvido com ❤️ para Programação Web 2**

