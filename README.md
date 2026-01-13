# 📞 Sistema de Chamadas Telefônicas

Sistema completo para gerenciar chamadas telefônicas com interface moderna e polling automático, integrado ao sistema de chat SMS existente.

## 🚀 Como Executar o Projeto

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### Instalação

1. **Instale as dependências:**

```bash
npm install
```

ou

```bash
yarn install
```

2. **Inicie o servidor de desenvolvimento:**

```bash
npm run dev
```

ou

```bash
yarn dev
```

3. **Acesse o projeto:**

O projeto será aberto automaticamente no navegador em `http://localhost:3000`

### Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera o build de produção
- `npm run preview` - Preview do build de produção

## 📁 Estrutura do Projeto

```
front-end-japa/
├── src/
│   ├── components/          # Componentes Vue
│   │   ├── CallModal.vue    # Modal de chamada
│   │   ├── CallButtonSimple.vue  # Botão simples de chamada
│   │   ├── ChatWithCallButton.vue  # Chat completo com botão
│   │   └── icons/           # Ícones SVG
│   ├── composables/         # Composables Vue
│   │   └── useCallStatus.js # Lógica de gerenciamento de chamadas
│   ├── services/            # Serviços
│   │   └── callApi.js       # API de chamadas
│   ├── examples/            # Exemplos de uso
│   │   ├── CallExample.vue
│   │   └── ChatIntegrationExample.vue
│   ├── App.vue              # Componente principal
│   └── main.js              # Entry point
├── index.html
├── vite.config.js           # Configuração do Vite
└── package.json
```

## 🔧 Configuração da API

Antes de usar, configure a URL da sua API em `src/services/callApi.js`:

```javascript
const api = axios.create({
  baseURL: 'https://sua-api.com/api', // Altere aqui
  timeout: 10000
})
```

## 📚 Documentação

- `README_CALL_SYSTEM.md` - Documentação técnica completa
- `GUIA_INTEGRACAO_CHAT.md` - Guia de integração no chat
- `MELHORIAS_DESIGN.md` - Melhorias de design aplicadas

## 🎨 Recursos

- ✅ Modal de chamada com design moderno
- ✅ Polling automático de status
- ✅ Animações suaves
- ✅ Design responsivo
- ✅ Acessibilidade (WCAG AA)
- ✅ Integração fácil com chat existente

## 🛠 Tecnologias

- Vue 3 (Composition API)
- Vite
- Axios
- CSS Moderno (Variáveis CSS, Flexbox, Grid)

## 📝 Próximos Passos

1. Configure a URL da API
2. Ajuste os endpoints conforme sua API C#
3. Integre no seu componente de chat existente
4. Customize cores e estilos se necessário
