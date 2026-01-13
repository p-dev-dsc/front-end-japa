# 🚀 Instruções de Execução do Projeto

## Passo a Passo para Executar

### 1. Instalar as Dependências

Abra o terminal na pasta do projeto e execute:

```bash
npm install
```

Isso irá instalar:
- Vue 3
- Vite (build tool)
- Axios (para chamadas HTTP)

### 2. Iniciar o Servidor de Desenvolvimento

```bash
npm run dev
```

### 3. Acessar o Projeto

O projeto será aberto automaticamente no navegador em:
```
http://localhost:3000
```

Se não abrir automaticamente, acesse manualmente essa URL.

## ✅ Verificando se Funcionou

Você deve ver:
- Uma página com título "Sistema de Chamadas"
- Dois exemplos:
  1. **Exemplo 1**: Formulário simples para testar chamadas
  2. **Exemplo 2**: Chat completo com botão de chamada integrado

## 🛠 Comandos Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento (hot reload) |
| `npm run build` | Gera build de produção na pasta `dist` |
| `npm run preview` | Preview do build de produção |

## ⚠️ Problemas Comuns

### Erro: "command not found: npm"
- Instale o Node.js: https://nodejs.org/
- Versão recomendada: Node.js 18 ou superior

### Erro: "Cannot find module"
- Execute `npm install` novamente
- Delete a pasta `node_modules` e execute `npm install`

### Porta 3000 já está em uso
- Vite tentará usar outra porta automaticamente
- Ou altere no `vite.config.js` a propriedade `server.port`

### CORS ao conectar com API
- Configure CORS na sua API C#
- Ou use um proxy no `vite.config.js`:

```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://sua-api.com',
      changeOrigin: true
    }
  }
}
```

## 📝 Próximos Passos Após Executar

1. **Teste os exemplos** - Clique nos botões e veja o modal funcionando
2. **Configure a API** - Edite `src/services/callApi.js` com sua URL
3. **Integre no seu chat** - Siga o `GUIA_INTEGRACAO_CHAT.md`

## 🎯 Estrutura de Arquivos Criada

```
front-end-japa/
├── package.json          ← Dependências do projeto
├── vite.config.js        ← Configuração do Vite
├── index.html            ← HTML principal
├── .gitignore           ← Arquivos ignorados pelo Git
├── README.md            ← Documentação principal
└── src/
    ├── main.js          ← Entry point
    ├── App.vue          ← Componente principal
    ├── style.css        ← Estilos globais
    └── ...              ← Seus componentes existentes
```

Pronto! O projeto está configurado e pronto para rodar! 🎉
