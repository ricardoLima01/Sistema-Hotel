# 🐳 Guia de Uso com Docker Compose

Este projeto inclui um arquivo `docker-compose.yml` para facilitar a configuração do banco de dados PostgreSQL.

## 📋 Pré-requisitos

- Docker instalado
- Docker Compose instalado

## 🚀 Como Usar

### 1. Iniciar o Banco de Dados

Execute o seguinte comando na raiz do projeto:

```bash
docker-compose up -d
```

Isso irá:
- Baixar a imagem do PostgreSQL 15 (se necessário)
- Criar e iniciar o container
- Configurar o banco de dados `hotel_db`
- Criar um volume para persistência de dados

### 2. Verificar se o Container Está Rodando

```bash
docker-compose ps
```

Você deve ver o container `hotel_postgres` com status "Up".

### 3. Configurar o Arquivo .env

Crie um arquivo `.env` na raiz do projeto com as seguintes configurações:

```env
DB_NAME=hotel_db
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=seu_secret_key_muito_seguro_aqui
PORT=5000
NODE_ENV=development
```

**Nota**: As credenciais padrão são:
- Usuário: `postgres`
- Senha: `postgres`
- Banco: `hotel_db`
- Porta: `5432`

### 4. Executar a Aplicação

Agora você pode executar o back-end normalmente:

```bash
npm run server
```

O Sequelize irá conectar automaticamente ao banco de dados e criar as tabelas necessárias.

## 🔧 Comandos Úteis

### Parar o Banco de Dados

```bash
docker-compose down
```

### Parar e Remover Volumes (apaga os dados)

```bash
docker-compose down -v
```

### Ver Logs do Banco

```bash
docker-compose logs -f postgres
```

### Acessar o PostgreSQL via CLI

```bash
docker-compose exec postgres psql -U postgres -d hotel_db
```

### Reiniciar o Container

```bash
docker-compose restart postgres
```

## 📊 Configurações do Docker Compose

O arquivo `docker-compose.yml` está configurado com:

- **Imagem**: PostgreSQL 15 Alpine (leve e rápida)
- **Porta**: 5432 (padrão do PostgreSQL)
- **Volume**: Persistência de dados em `postgres_data`
- **Health Check**: Verifica se o banco está pronto
- **Restart**: Reinicia automaticamente se o container parar

## 🔒 Segurança

⚠️ **Importante**: As credenciais padrão (`postgres/postgres`) são apenas para desenvolvimento. 

Para produção:
1. Altere as credenciais no `docker-compose.yml`
2. Use variáveis de ambiente ou secrets
3. Configure um usuário específico para a aplicação
4. Use senhas fortes

## 🐛 Solução de Problemas

### Erro: Porta 5432 já em uso

Se você já tem PostgreSQL rodando localmente na porta 5432, você pode:

1. **Parar o PostgreSQL local** (recomendado para desenvolvimento)
2. **Alterar a porta no docker-compose.yml**:
   ```yaml
   ports:
     - "5433:5432"  # Acesse via localhost:5433
   ```
   E atualize o `.env`:
   ```env
   DB_PORT=5433
   ```

### Container não inicia

```bash
# Ver logs detalhados
docker-compose logs postgres

# Recriar o container
docker-compose up -d --force-recreate
```

### Resetar o banco de dados

```bash
# Parar e remover tudo
docker-compose down -v

# Iniciar novamente
docker-compose up -d
```

## 📝 Exemplo de Uso Completo

```bash
# 1. Iniciar o banco
docker-compose up -d

# 2. Aguardar alguns segundos para o banco inicializar
sleep 5

# 3. Instalar dependências (se ainda não fez)
npm install
cd frontend && npm install && cd ..

# 4. Executar o servidor
npm run server

# 5. Em outro terminal, executar o front-end
cd frontend
npm run dev
```

## 🎯 Vantagens de Usar Docker

- ✅ Não precisa instalar PostgreSQL localmente
- ✅ Ambiente isolado e consistente
- ✅ Fácil de resetar o banco de dados
- ✅ Mesma configuração para toda a equipe
- ✅ Não interfere com outras instalações do PostgreSQL

---

**Dica**: Mantenha o Docker Compose rodando enquanto desenvolve. O container reinicia automaticamente se o computador reiniciar (graças ao `restart: unless-stopped`).

