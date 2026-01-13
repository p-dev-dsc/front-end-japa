# ⚡ Teste Rápido do Visual

## ✅ Tudo Configurado!

Os exemplos já estão configurados para usar o **MOCK** (simulação), então você pode ver tudo funcionando sem precisar da API!

## 🚀 Como Testar (2 passos)

### 1. Execute o projeto:
```bash
npm install
npm run dev
```

### 2. Teste no navegador:

Abra `http://localhost:3000` e você verá:

#### 📱 Exemplo 1: Chamada Simples
- Digite um número: `11987654321`
- Clique em "Iniciar Chamada"
- **Veja a mágica acontecer!** ✨
  - Modal aparece com animação
  - Status muda automaticamente:
    - ⏳ Iniciando...
    - 📞 Ligando...
    - 🔔 Tocando...
    - ✅ Em chamada (com contador de tempo!)
  - Teste o botão "Encerrar Chamada"

#### 💬 Exemplo 2: Chat Completo
- Veja o chat com botão de telefone no header
- Clique no botão de telefone
- Veja o modal aparecer e a progressão automática
- Teste enviar mensagens (funciona!)

## 🎨 O Que Você Verá

✅ **Modal moderno** com design profissional
✅ **Animações suaves** (entrada, pulsação, ripple)
✅ **Transições entre estados** 
✅ **Contador de duração** funcionando
✅ **Botões responsivos** com hover effects
✅ **Design responsivo** (teste redimensionando a janela)
✅ **Ícones animados** com efeitos visuais

## 🔄 Como Funciona o Mock

O mock simula automaticamente:
- Delay de rede realista (0.3s - 0.8s)
- Progressão automática dos status
- Contador de duração funcionando
- Todos os estados de chamada

**Sequência automática:**
1. Iniciando (0.8s)
2. Ligando (1s depois)
3. Tocando (2s depois)
4. Em chamada (3s depois) + contador começa

## 🎯 Testar Diferentes Cenários

Para ver outros estados, você pode editar `src/services/callApiMock.js` e modificar o método `_simulateCallProgress()`.

## 📝 Voltar para API Real

Quando quiser usar a API real:

1. Edite os arquivos e troque:
   ```javascript
   // DE:
   import { useCallStatus } from '@/composables/useCallStatusMock'
   
   // PARA:
   import { useCallStatus } from '@/composables/useCallStatus'
   ```

2. Configure a URL da API em `src/services/callApi.js`

**Pronto! Agora é só executar e ver o visual funcionando!** 🎉
