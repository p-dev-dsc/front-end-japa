# 👀 Como Testar o Visual Sem API

Este guia mostra como testar todos os visuais e animações sem precisar configurar a API real.

## 🚀 Método Rápido (Recomendado)

### Opção 1: Usar o Mock Globalmente

Edite o arquivo `src/composables/useCallStatus.js` e altere a importação:

**ANTES:**
```javascript
import { callApi } from '@/services/callApi'
```

**DEPOIS:**
```javascript
// import { callApi } from '@/services/callApi'
import { callApiMock as callApi } from '@/services/callApiMock'
```

Agora todos os componentes usarão o mock automaticamente!

### Opção 2: Usar Composables Separados

Use o composable específico para mock nos seus exemplos:

```vue
<script setup>
// Em vez de:
// import { useCallStatus } from '@/composables/useCallStatus'

// Use:
import { useCallStatus } from '@/composables/useCallStatusMock'
</script>
```

## 📱 O Que o Mock Simula

O mock simula automaticamente a seguinte sequência:

1. **Iniciando** (0.8s) - Estado inicial
2. **Ligando** (1s depois) - Processando chamada
3. **Tocando** (2s depois) - Telefone tocando
4. **Em chamada** (3s depois) - Conectado, contador de duração inicia

### Como Testar Diferentes Cenários

Você pode simular diferentes resultados editando `src/services/callApiMock.js`:

#### Simular Falha
```javascript
// No console do navegador ou adicione um botão de teste:
await callApiMock.simulateFailure()
```

#### Simular Linha Ocupada
```javascript
await callApiMock.simulateBusy()
```

#### Simular Sem Resposta
Edite `_simulateCallProgress()` para retornar `'no-answer'` em vez de `'connected'`

## 🎨 Estados Visuais que Você Pode Ver

Com o mock ativo, você verá:

✅ **Modal aparecendo** com animação suave
✅ **Ícone pulsando** durante "ligando" e "tocando"
✅ **Status mudando** automaticamente
✅ **Contador de duração** funcionando quando conectado
✅ **Botão de encerrar** aparecendo
✅ **Transições suaves** entre estados
✅ **Animações de ripple** no ícone

## 🧪 Teste Completo

1. **Execute o projeto:**
   ```bash
   npm run dev
   ```

2. **Teste o Exemplo 1:**
   - Digite um número (ex: `11987654321`)
   - Clique em "Iniciar Chamada"
   - Observe a progressão automática dos status

3. **Teste o Exemplo 2 (Chat):**
   - Clique no botão de telefone no header
   - Veja o modal aparecer
   - Aguarde a progressão automática
   - Teste o botão "Encerrar Chamada"

## 🔄 Voltar para API Real

Quando quiser usar a API real novamente:

1. Edite `src/composables/useCallStatus.js`
2. Descomente a linha da API real:
   ```javascript
   import { callApi } from '@/services/callApi'
   // import { callApiMock as callApi } from '@/services/callApiMock'
   ```

3. Ou use o composable normal:
   ```javascript
   import { useCallStatus } from '@/composables/useCallStatus'
   ```

## 💡 Dica: Criar Botões de Teste

Você pode adicionar botões de teste no seu componente:

```vue
<template>
  <div>
    <!-- Seus componentes normais -->
    
    <!-- Botões de teste (remova em produção) -->
    <div v-if="isDevelopment" class="test-buttons">
      <button @click="simulateFailure">Simular Falha</button>
      <button @click="simulateBusy">Simular Ocupado</button>
    </div>
  </div>
</template>

<script setup>
import { callApiMock } from '@/services/callApiMock'

const isDevelopment = import.meta.env.DEV

const simulateFailure = async () => {
  await callApiMock.simulateFailure()
}

const simulateBusy = async () => {
  await callApiMock.simulateBusy()
}
</script>
```

## ✨ Visualizações Disponíveis

Com o mock, você pode ver:

- ✅ Modal de chamada completo
- ✅ Todas as animações (pulsação, ripple, transições)
- ✅ Mudanças de status em tempo real
- ✅ Contador de duração funcionando
- ✅ Botões de ação (encerrar)
- ✅ Mensagens de erro
- ✅ Design responsivo
- ✅ Todos os estados visuais

**Agora você pode testar todo o visual sem precisar da API!** 🎉
