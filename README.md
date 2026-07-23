# 🏆 API da Champions (Futebol)

Esta é uma API REST desenvolvida em Node.js com Express e TypeScript que fornece informações sobre clubes de futebol e jogadores (com estatísticas detalhadas como Overall, Ritmo, Chute, Passe, Drible, Defesa e Físico).

O projeto adota uma arquitetura em camadas estruturada em **Controller-Service-Repository**, garantindo uma separação clara de responsabilidades, alta testabilidade e facilidade de manutenção.

---

## 🛠️ Tecnologias Utilizadas

- **Node.js** (v20+)
- **TypeScript** (Tipagem estática e segurança de código)
- **Express** (Framework web minimalista)
- **CORS** (Configuração de compartilhamento de recursos entre origens)
- **TSX & TSUP** (Execução rápida em desenvolvimento e compilação otimizada)

---

## 📂 Estrutura do Projeto

```text
src/
├── controllers/    # Camada de controle (manipulação de requisições e respostas HTTP)
├── data/           # Fonte de dados local (arquivos JSON)
├── model/          # Interfaces TypeScript (definição de entidades e tipos)
├── repositories/   # Camada de persistência (acesso direto aos dados)
├── router/         # Definição das rotas da API
├── services/       # Camada de negócio (regras e lógica de negócio da API)
├── utils/          # Funções utilitárias (status HTTP, respostas padrões)
├── app.ts          # Configuração inicial do Express e Middlewares
└── server.ts       # Inicialização e escuta do servidor
```

---

## 🚀 Como Executar o Projeto

### 1. Instalar as Dependências

```bash
npm install
```

### 2. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto e configure a porta de execução:

```env
PORT=3333
```

### 3. Rodar em Modo de Desenvolvimento

```bash
npm run start:dev
```
O servidor iniciará em `http://localhost:3333` (ou na porta configurada no seu `.env`).

### 4. Compilar para Produção

```bash
npm run dist
```
Os arquivos JavaScript finais serão gerados na pasta de distribuição correspondente.

---

## 🗺️ Endpoints da API

A API expõe as seguintes rotas a partir do prefixo `/api`:

### ⚽ Jogadores (`/api/players`)

- `GET /api/players` - Retorna a lista de todos os jogadores cadastrados.
- `GET /api/players/:id` - Retorna os dados de um jogador específico pelo seu ID.
- `POST /api/players` - Cria um novo jogador (enviar dados no corpo da requisição).
- `PATCH /api/players/:id` - Atualiza as estatísticas de um jogador específico pelo seu ID.
- `DELETE /api/players/:id` - Remove um jogador da lista.

### 🛡️ Clubes (`/api/clubs`)

- `GET /api/clubs` - Retorna a lista de todos os clubes cadastrados no sistema.

---

## 📄 Licença

Este projeto está sob a licença ISC.
