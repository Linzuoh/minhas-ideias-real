# Criador de Personagens e Histórias de RPG com IA

Um aplicativo web completo para criar personagens de RPG e gerar histórias imersivas usando inteligência artificial.

## Funcionalidades

- **Wizard de Criação**: Interface passo-a-passo para criar personagens detalhados
- **Geração de Histórias**: IA cria narrativas personalizadas baseadas no personagem
- **Estilos Narrativos**: Escolha entre épico, sombrio, fantasia clássica, moderno, lírico e realista
- **Personalidade Rica**: Defina traços, medos, metas e defeitos do personagem
- **Banco de Dados Local**: Armazenamento persistente com SQLite
- **Regeneração**: Gere novas histórias mantendo a ficha do personagem
- **Validação Robusta**: Validação de dados com Zod
- **Testes Unitários**: Cobertura de testes para serviços críticos
- **Rate Limiting**: Proteção contra abuso de API
- **Roteamento React**: Navegação SPA com React Router

## Tecnologias

### Frontend
- React 19 + TypeScript
- Vite
- Tailwind CSS (tema dark fantasy)
- React Router DOM
- Axios para API calls

### Backend
- Node.js + Express
- TypeScript
- SQLite para persistência
- Zod para validação
- Jest para testes
- Express Rate Limit
- Arquitetura modular com separação de responsabilidades

### IA
- Serviço mock (pronto para integração com APIs como OpenAI)

## Estrutura do Projeto

```
/
├── frontend/          # Aplicação React
│   ├── src/
│   │   ├── components/
│   │   │   ├── Wizard/     # Componentes do wizard
│   │   │   ├── CharacterCard.tsx
│   │   │   └── StoryViewer.tsx
│   │   ├── pages/          # Páginas principais
│   │   ├── services/       # API client
│   │   ├── types/          # TypeScript types
│   │   └── styles/
│   └── package.json
├── backend/           # API REST
│   ├── src/
│   │   ├── controllers/    # Lógica de controllers
│   │   ├── services/       # Serviços de negócio e IA
│   │   ├── models/         # Modelos de dados e validação
│   │   ├── routes/         # Definição de rotas
│   │   ├── database/       # Conexão com banco
│   │   ├── __tests__/      # Testes unitários
│   │   └── server.ts       # Ponto de entrada
│   ├── prisma/             # Configuração Prisma (opcional)
│   └── package.json
└── README.md
```

## Como Executar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação e Execução

1. **Clone o repositório** (ou extraia os arquivos)

2. **Instale as dependências do backend:**
   ```bash
   cd backend
   npm install
   ```

3. **Instale as dependências do frontend:**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Inicie o backend:**
   ```bash
   cd backend
   npm run dev
   ```
   O servidor estará rodando em http://localhost:3000

5. **Inicie o frontend:**
   ```bash
   cd frontend
   npm run dev
   ```
   A aplicação estará disponível em http://localhost:5173

## API Endpoints

- `POST /characters/create` - Criar personagem e gerar história
- `GET /characters` - Listar todos os personagens
- `GET /characters/:id` - Obter personagem específico
- `POST /ai/regenerate` - Regenerar história de um personagem

## Validação e Testes

### Validação com Zod
O backend utiliza Zod para validação robusta de dados de entrada, garantindo integridade e segurança.

### Testes Unitários
Execute os testes com:
```bash
cd backend
npm test
```

Cobertura inclui:
- PromptBuilderService
- CharacterService (com mocks)
- AIService (mocks)

## Desenvolvimento

### Adicionando Novos Estilos Narrativos
Edite `PromptBuilderService.ts` para adicionar novos estilos.

### Integrando com IA Real
Substitua o `AIService.ts` para usar APIs como OpenAI, Anthropic, etc.

### Expandindo o Sistema
- Adicione mundos e reinos
- Implemente campanhas
- Crie modo Mestre com IA como narrador

## Rate Limiting
Implementado com express-rate-limit:
- 100 requisições por IP a cada 15 minutos
- Configurável no `server.ts`

## Arquitetura

O projeto segue princípios de Clean Architecture com:
- Separação clara entre camadas
- Injeção de dependências
- Tipagem forte
- Código modular e extensível
- Validação rigorosa
- Testes automatizados

## Contribuição

Sinta-se à vontade para contribuir com melhorias, correções de bugs ou novas funcionalidades!