# 🔧 FitLife Pro - Backend

Backend do aplicativo FitLife Pro desenvolvido com **Express** e **TypeScript**.

## 📋 Visão Geral

Servidor HTTP que fornece APIs RESTful para o aplicativo mobile gerenciar:
- Usuários e autenticação
- Exercícios e treinos
- Histórico de atividades
- Dados do perfil

## 📁 Estrutura

```
Back-end/
├── server.ts           # Arquivo principal do servidor
├── package.json        # Dependências e scripts
├── tsconfig.json       # Configuração TypeScript
├── history.json        # Dados/histórico (se aplicável)
└── README.md          # Esta documentação
```

## 📦 Dependências

### Produção

| Pacote | Versão | Descrição |
|--------|--------|-----------|
| `express` | ^5.2.1 | Framework web minimalista |
| `cors` | ^2.8.6 | Middleware para CORS |
| `axios` | ^1.16.0 | Cliente HTTP para requisições |

### Desenvolvimento

| Pacote | Versão | Descrição |
|--------|--------|-----------|
| `typescript` | ^6.0.3 | Suporte a TypeScript |
| `ts-node` | ^10.9.2 | Executor de arquivos TypeScript |
| `@types/node` | ^25.6.2 | Tipos para Node.js |
| `@types/express` | ^5.0.6 | Tipos para Express |
| `@types/cors` | ^2.8.19 | Tipos para CORS |

## 🚀 Como Iniciar

### 1. Instalação de Dependências

```bash
npm install
```

### 2. Iniciar o Servidor

```bash
npm run dev
```

O servidor iniciará em `http://localhost:3000`

### 3. Testes

```bash
npm test
```

> ⚠️ Testes ainda não foram configurados

## 🔌 Endpoints (Exemplo)

### Health Check
```
GET /
```

### Usuários
```
POST   /api/users/register
POST   /api/users/login
GET    /api/users/:id
PUT    /api/users/:id
DELETE /api/users/:id
```

### Exercícios
```
GET  /api/exercises
GET  /api/exercises/:id
POST /api/exercises
```

### Treinos
```
GET  /api/workouts
POST /api/workouts
```

> 📝 Adicione seus endpoints conforme implementar

## ⚙️ Configuração

### server.ts

Arquivo principal que configura:
- Porta do servidor
- Middlewares (CORS, JSON parsing)
- Rotas
- Error handling

### Porta Padrão

```typescript
const PORT = 3000;
```

Altere conforme necessário.

### CORS

CORS está habilitado para aceitar requisições de qualquer origem:

```typescript
app.use(cors());
```

Para restringir a um domínio específico:

```typescript
app.use(cors({
  origin: 'http://localhost:19000', // Porta do Expo
  credentials: true
}));
```

## 📝 Variáveis de Ambiente

Crie um arquivo `.env` para configurações sensíveis:

```env
PORT=3000
NODE_ENV=development
DATABASE_URL=...
API_KEY=...
```

> 📝 Implemente dotenv se necessário

## 🔍 Estrutura de Resposta API

### Resposta de Sucesso

```json
{
  "success": true,
  "data": { /* dados */ },
  "message": "Operação realizada com sucesso"
}
```

### Resposta de Erro

```json
{
  "success": false,
  "error": "Descrição do erro",
  "statusCode": 400
}
```

## 🛠️ Desenvolvimento

### TypeScript

Configurado com:
- Target: ES2020+
- Strict mode ativado
- ESM interop habilitado

### Executar em Desenvolvimento

```bash
npm run dev
```

Monitora mudanças automáticamente via ts-node

### Compilar para Produção

```bash
npx tsc
```

Gera pasta `dist/` com JavaScript compilado

## 🔐 Segurança

Recomendações:

- [ ] Implementar autenticação (JWT)
- [ ] Validar entrada de dados
- [ ] Sanitizar queries de banco de dados
- [ ] Usar HTTPS em produção
- [ ] Rate limiting
- [ ] Helmet.js para headers de segurança

## 🗄️ Banco de Dados

> 📝 Adicione instruções de banco de dados aqui

Sugestões:
- MongoDB
- PostgreSQL
- SQLite
- Firestore

## 📊 Logging

Implemente logging para monitoramento:

```typescript
console.log('[INFO]', message);
console.error('[ERROR]', error);
```

Considere usar: `winston`, `pino`, ou `bunyan`

## 🧪 Testes

Configure testes com:
- Jest
- Supertest (para testes HTTP)
- Mocha + Chai

Exemplo:
```bash
npm install --save-dev jest @types/jest ts-jest
npm install --save-dev supertest @types/supertest
```

## 📡 Comunicação com Frontend

O frontend acessa os endpoints via:

```typescript
// my-app/src
const response = await axios.get('http://localhost:3000/api/exercises');
```

Certifique-se de que:
- Backend está rodando
- CORS está configurado corretamente
- IP/Porta estão acessíveis

## 🐛 Troubleshooting

### Porta já em uso

```bash
# Encontre o processo usando a porta
netstat -ano | findstr :3000

# Mude a porta no código ou:
kill -9 <PID>
```

### CORS Error

Verifique se `cors()` está configurado antes das rotas

### Módulo não encontrado

```bash
npm install
npm install -g ts-node
```

## 📚 Recursos Úteis

- [Express Docs](https://expressjs.com/)
- [TypeScript Docs](https://www.typescriptlang.org/)
- [CORS Guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- [ts-node](https://typestrong.org/ts-node/)

## 🚀 Deploy

### Opções de Hosting

- Heroku
- Railway
- Render
- DigitalOcean
- AWS

### Preparação

```bash
# Compilar
npm run build

# Iniciar produção
npm start
```

Atualize `package.json`:
```json
{
  "scripts": {
    "start": "node dist/server.js",
    "build": "tsc"
  }
}
```

## 📞 Contato / Suporte

Para dúvidas sobre o backend, verifique:
1. Logs do console
2. Network tab do navegador/Expo
3. Variáveis de ambiente
4. Configuração de CORS

---

**Última atualização**: 2026-07-11
