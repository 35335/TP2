# Task Manager — Node.js + MongoDB + Frontend

## Estrutura do Projeto

```
backend/
├── server.js              ← Entrada principal da API
├── package.json
├── seed.js                ← Popular a BD com dados de exemplo
├── .env.example           ← Copiar para .env e configurar
├── models/
│   ├── Tarefa.js
│   ├── Colaborador.js
│   └── Atribuicao.js
└── routes/
    ├── tarefas.js
    ├── colaboradores.js
    └── atribuicoes.js

frontend/
└── index.html             ← Abrir diretamente no browser
```

---

## 1. Pré-requisitos

- Node.js v18+
- MongoDB (local ou MongoDB Atlas)

---

## 2. Backend — Instalação

```bash
cd backend
npm install
cp .env.example .env
# Editar .env com a sua MONGO_URI se necessário
npm run dev         # modo desenvolvimento (nodemon)
# ou
npm start           # modo produção
```

A API fica disponível em: http://localhost:3000

### Popular base de dados com dados de exemplo

```bash
npm run seed
```

---

## 3. Frontend — Abertura

Abrir o ficheiro `frontend/index.html` diretamente no browser.

> ⚠️ Para o frontend comunicar com a API, o backend tem de estar a correr em `localhost:3000`.

Se usar MongoDB Atlas ou porta diferente, editar a linha no `index.html`:
```js
const API = 'http://localhost:3000/api';
```

---

## 4. Endpoints da API

### Tarefas
| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /api/tarefas | Listar tarefas (filtros: estado, status, dataConlusao, emAberto) |
| GET | /api/tarefas/stats | Estatísticas para mapa de gestão |
| GET | /api/tarefas/:id | Obter tarefa por ID |
| POST | /api/tarefas | Criar tarefa |
| PUT | /api/tarefas/:id | Atualizar tarefa |
| PATCH | /api/tarefas/:id/estado | Alterar estado (atualiza dataConlusao automaticamente) |
| DELETE | /api/tarefas/:id | Eliminar tarefa |

### Colaboradores
| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /api/colaboradores | Listar todos |
| GET | /api/colaboradores/:id | Obter por ID |
| POST | /api/colaboradores | Criar colaborador |
| PUT | /api/colaboradores/:id | Atualizar |
| DELETE | /api/colaboradores/:id | Eliminar |

### Atribuições
| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /api/atribuicoes | Listar todas (com populate) |
| GET | /api/atribuicoes/colaborador/:id | Tarefas de um colaborador |
| POST | /api/atribuicoes | Atribuir tarefa { tarefaId, colaboradorId } |
| DELETE | /api/atribuicoes/:id | Remover atribuição |

---

## 5. Funcionalidades

- ✅ CRUD completo de Tarefas, Colaboradores e Atribuições
- ✅ Cálculo automático de Status (Atrasado / No prazo / Com atraso)
- ✅ Atualização automática da data de conclusão ao marcar como "Concluído"
- ✅ Pesquisa/filtro por estado, status, data de conclusão, em aberto
- ✅ Ícones de status na coluna Status (🔴 Atrasado, 🟢 No prazo, 🟡 Com atraso)
- ✅ Mapa de gestão com barras de progresso por estado e status
- ✅ Routing com 4 menus (Tarefas, Colaboradores, Atribuições, Mapa)
- ✅ ngClass equivalente via classes dinâmicas nos badges
- ✅ *ngIf/*ngSwitch equivalente via renderização condicional JS
