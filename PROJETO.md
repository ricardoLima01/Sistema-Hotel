# Sistema de Gerenciamento de Hotel - Projeto 2

## 📋 Resumo do Projeto

Este projeto implementa um sistema completo de gerenciamento de hotel conforme as especificações do Projeto 2 da disciplina Programação Web 2.

## ✅ Funcionalidades Implementadas

### Autenticação
- ✅ Registro de usuários
- ✅ Login com JWT
- ✅ Rotas protegidas
- ✅ Middleware de autenticação
- ✅ Context API para gerenciamento de estado de autenticação

### Módulo de Clientes
- ✅ Listar todos os clientes
- ✅ Buscar cliente por ID
- ✅ Criar novo cliente
- ✅ Editar cliente existente
- ✅ Excluir cliente (com validação de reservas)
- ✅ Validação de CPF único

### Módulo de Quartos
- ✅ Listar todos os quartos
- ✅ Buscar quarto por ID
- ✅ Criar novo quarto
- ✅ Editar quarto existente
- ✅ Excluir quarto (com validação de reservas)
- ✅ Controle de disponibilidade
- ✅ Tipos de quarto: Simples, Duplo, Suíte, Luxo
- ✅ Filtros por disponibilidade e tipo

### Módulo de Reservas
- ✅ Listar todas as reservas
- ✅ Buscar reserva por ID
- ✅ Criar nova reserva
- ✅ Editar reserva existente
- ✅ Excluir reserva
- ✅ Cálculo automático de valor total
- ✅ Verificação de disponibilidade do quarto
- ✅ Validação de datas
- ✅ Status: Confirmada, Cancelada, Concluída
- ✅ Relacionamentos com Cliente e Quarto

### Interface
- ✅ Dashboard com estatísticas
- ✅ Design responsivo
- ✅ CSS Modules
- ✅ Navegação intuitiva
- ✅ Modais para formulários
- ✅ Mensagens de erro e sucesso
- ✅ Loading states

## 🏗️ Arquitetura

### Back-End (MVC)
```
backend/
├── config/          # Configurações (banco de dados)
├── controllers/     # Lógica de negócio
├── middleware/      # Middlewares (autenticação)
├── models/          # Modelos Sequelize
└── routes/          # Rotas da API
```

### Front-End (Component-Based)
```
frontend/src/
├── components/      # Componentes reutilizáveis
├── context/         # Context API (Auth)
├── pages/           # Páginas principais
├── services/        # Serviços (API)
└── App.jsx          # Roteamento
```

## 🔒 Segurança

- Senhas criptografadas com bcryptjs
- Tokens JWT com expiração
- Validação de dados no back-end
- Rotas protegidas
- Interceptor Axios para renovação de token

## 📊 Banco de Dados

### Modelos
1. **User**: Usuários do sistema
2. **Cliente**: Hóspedes
3. **Quarto**: Quartos do hotel
4. **Reserva**: Reservas de quartos

### Relacionamentos
- Cliente → Reserva (1:N)
- Quarto → Reserva (1:N)

## 🎨 Tecnologias Utilizadas

### Back-End
- Node.js + Express.js
- Sequelize ORM
- PostgreSQL
- JWT (jsonwebtoken)
- bcryptjs
- CORS
- dotenv

### Front-End
- React 18
- Vite
- React Router v6
- Axios
- CSS Modules

## 📝 Endpoints da API

### Autenticação
- `POST /api/auth/register` - Registrar
- `POST /api/auth/login` - Login

### Clientes
- `GET /api/clientes` - Listar
- `GET /api/clientes/:id` - Buscar
- `POST /api/clientes` - Criar
- `PUT /api/clientes/:id` - Atualizar
- `DELETE /api/clientes/:id` - Excluir

### Quartos
- `GET /api/quartos` - Listar
- `GET /api/quartos/:id` - Buscar
- `POST /api/quartos` - Criar
- `PUT /api/quartos/:id` - Atualizar
- `DELETE /api/quartos/:id` - Excluir

### Reservas
- `GET /api/reservas` - Listar
- `GET /api/reservas/:id` - Buscar
- `POST /api/reservas` - Criar
- `PUT /api/reservas/:id` - Atualizar
- `DELETE /api/reservas/:id` - Excluir

## 🚀 Como Executar

1. Instalar dependências: `npm install` e `cd frontend && npm install`
2. Configurar `.env` com credenciais do PostgreSQL
3. Criar banco de dados: `CREATE DATABASE hotel_db;`
4. Executar: `npm run dev` (ou separadamente: `npm run server` e `cd frontend && npm run dev`)
5. Acessar: http://localhost:3000

## 📚 Documentação

- `README.md` - Documentação completa
- `INSTALACAO.md` - Guia de instalação rápida
- `PROJETO.md` - Este arquivo (resumo do projeto)

## ✨ Diferenciais

- Cálculo automático de valores de reserva
- Verificação de disponibilidade de quartos
- Interface moderna e responsiva
- Validações completas no back-end
- Tratamento de erros adequado
- Código organizado seguindo boas práticas
- Autenticação JWT completa
- Relacionamentos bem definidos no banco

---

**Projeto desenvolvido para Programação Web 2**

