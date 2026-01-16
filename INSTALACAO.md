# Guia de Instalação Rápida

## Passos para Executar o Projeto

### Opção 1: Com Docker Compose (Mais Fácil) 🐳

1. **Inicie o banco de dados**
```bash
docker-compose up -d
```

2. **Instale as dependências**

Na raiz do projeto:
```bash
npm install
```

No diretório frontend:
```bash
cd frontend
npm install
cd ..
```

3. **Configure o arquivo `.env`**

Crie o arquivo `.env` na raiz do projeto:
```env
DB_NAME=hotel_db
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=seu_secret_key_muito_seguro
PORT=5000
NODE_ENV=development
```

**Pronto!** O banco de dados já está configurado. Pule para o passo 3.

### Opção 2: PostgreSQL Local

1. **Instale as dependências**

Na raiz do projeto:
```bash
npm install
```

No diretório frontend:
```bash
cd frontend
npm install
cd ..
```

2. **Configure o Banco de Dados**

- Certifique-se de que o PostgreSQL está instalado e rodando
- Crie o banco de dados:
```sql
CREATE DATABASE hotel_db;
```

3. **Configure o arquivo `.env`**

Crie o arquivo `.env` na raiz do projeto:
```env
DB_NAME=hotel_db
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=seu_secret_key_muito_seguro
PORT=5000
NODE_ENV=development
```

### 3. Executar o Projeto

#### Opção 1: Executar Separadamente

Terminal 1 - Back-end:
```bash
npm run server
```

Terminal 2 - Front-end:
```bash
cd frontend
npm run dev
```

#### Opção 2: Executar Tudo Junto

```bash
npm run dev
```

### 4. Acessar a Aplicação

- Front-end: http://localhost:3000
- Back-end API: http://localhost:5000

### 5. Primeiro Uso

1. Acesse http://localhost:3000
2. Clique em "Não tem uma conta? Registre-se"
3. Crie sua conta de usuário
4. Faça login e comece a usar o sistema!

## Solução de Problemas

### Erro de Conexão com Banco de Dados

- Verifique se o PostgreSQL está rodando
- Confirme as credenciais no arquivo `.env`
- Verifique se o banco `hotel_db` foi criado

### Erro de Porta em Uso

- Altere a porta no arquivo `.env` (PORT=5001)
- Ou altere a porta do front-end no `vite.config.js`

### Erro de Módulos Não Encontrados

- Execute `npm install` novamente
- Delete `node_modules` e `package-lock.json` e reinstale

## Estrutura de Pastas

```
web2/
├── backend/          # Código do servidor Node.js
├── frontend/          # Código do cliente React
├── .env              # Variáveis de ambiente (criar)
├── .env.example      # Exemplo de variáveis
└── README.md         # Documentação completa
```

