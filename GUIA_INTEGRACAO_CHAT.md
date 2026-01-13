# 📞 Guia de Integração - Botão de Chamada no Chat SMS

Este guia mostra como adicionar o botão de chamada ao seu chat de SMS existente.

## 🎯 Situação Atual

Você já tem:
- ✅ Interface de chat de SMS funcionando
- ✅ Envio e recebimento de mensagens
- ✅ Lista de contatos/conversas

Você precisa:
- ➕ Adicionar botão de telefone para iniciar chamadas
- ➕ Modal com status da chamada em tempo real
- ➕ Integração com API C# que gerencia as chamadas

## 🚀 Integração Rápida

### Opção 1: Integração Mínima (Apenas o Botão + Modal)

Se você só quer adicionar o botão no seu chat existente:

```vue
<template>
  <div class="seu-chat-existente">
    <!-- Seu header do chat -->
    <div class="chat-header">
      <h3>{{ contactName }}</h3>
      
      <!-- ADICIONE ESTE BOTÃO -->
      <button 
        class="call-button"
        @click="handleCall"
        :disabled="isCalling"
      >
        <PhoneIcon />
        {{ isCalling ? 'Chamando...' : 'Ligar' }}
      </button>
    </div>

    <!-- Seu chat de mensagens aqui -->
    <div class="messages">
      <!-- ... -->
    </div>

    <!-- ADICIONE O MODAL -->
    <CallModal
      :is-calling="isCalling"
      :call-status="callStatus"
      :error="error"
      @end-call="handleEndCall"
    />
  </div>
</template>

<script setup>
import { useCallStatus } from '@/composables/useCallStatus'
import CallModal from '@/components/CallModal.vue'
import PhoneIcon from '@/components/icons/PhoneIcon.vue'

// Pegue o número do telefone do seu contexto (props, store, etc.)
const phoneNumber = '11987654321' // ou de onde vier

// Use o composable
const {
  callStatus,
  isCalling,
  error,
  startCall,
  endCall,
  resetCall
} = useCallStatus()

// Função para iniciar chamada
const handleCall = async () => {
  await startCall(phoneNumber)
}

// Função para encerrar
const handleEndCall = async () => {
  await endCall()
  setTimeout(() => resetCall(), 2000)
}
</script>
```

### Opção 2: Usar o Componente Completo

Se preferir, use o componente `ChatWithCallButton.vue` que já vem pronto:

```vue
<template>
  <ChatWithCallButton
    :phone-number="currentContact.phone"
    :contact-name="currentContact.name"
    :messages="messages"
    @send-message="handleSendMessage"
  />
</template>

<script setup>
import ChatWithCallButton from '@/components/ChatWithCallButton.vue'

// Seus dados existentes
const currentContact = {
  name: 'João Silva',
  phone: '11987654321'
}
</script>
```

## 📍 Onde Adicionar o Botão?

### Sugestão 1: No Header do Chat (Recomendado)

Junto com o nome e informações do contato:

```
┌─────────────────────────────────────┐
│ [Avatar] João Silva        [📞]     │
│         (11) 98765-4321             │
└─────────────────────────────────────┘
```

### Sugestão 2: Na Barra de Ações

Perto dos botões de anexo, emoji, etc.:

```
┌─────────────────────────────────────┐
│ [💬] [📎] [😊] [📞]                 │
└─────────────────────────────────────┘
```

### Sugestão 3: Como Badge Flutuante

Um botão fixo que aparece durante a conversa:

```vue
<button 
  class="floating-call-button"
  v-if="phoneNumber"
  @click="handleCall"
>
  <PhoneIcon />
</button>

<style>
.floating-call-button {
  position: fixed;
  bottom: 80px;
  right: 20px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  cursor: pointer;
}
</style>
```

## 🔌 Integração com sua API

Edite `src/services/callApi.js` e ajuste os endpoints:

```javascript
// Se sua API for: POST /api/v1/calls/iniciar
async initiateCall(phoneNumber, data = {}) {
  const response = await api.post('/api/v1/calls/iniciar', {
    numero: phoneNumber, // ajuste os nomes dos campos
    ...data
  })
  return response.data
}

// Se o status vier em: GET /api/v1/calls/{id}
async getCallStatus(callId) {
  const response = await api.get(`/api/v1/calls/${callId}`)
  return response.data
}
```

## 🎨 Personalizando o Estilo

O botão já vem estilizado, mas você pode customizar:

```vue
<style scoped>
.call-button {
  /* Seu estilo personalizado */
  padding: 8px 16px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
}
</style>
```

## 📱 Fluxo Completo

1. **Usuário clica no botão de telefone** → `handleCall()` é chamado
2. **Composable inicia chamada** → `startCall(phoneNumber)` envia POST para API
3. **API retorna callId** → Polling automático começa (a cada 2s)
4. **Modal aparece** → Mostra status em tempo real
5. **Status atualiza** → "Iniciando" → "Ligando" → "Tocando" → "Conectada"
6. **Usuário encerra** → `endCall()` → Status muda para "Encerrada"
7. **Modal fecha automaticamente** após 2 segundos

## ❓ Perguntas Frequentes

### Como obter o número de telefone do contato?

Depende de onde você armazena os dados:

```javascript
// Se vem de props
const props = defineProps({
  contact: Object
})
const phoneNumber = props.contact.phone

// Se vem de store (Vuex/Pinia)
import { useStore } from '@/stores/chat'
const store = useStore()
const phoneNumber = store.currentContact?.phone

// Se vem de route params
import { useRoute } from 'vue-router'
const route = useRoute()
const phoneNumber = route.params.phone
```

### E se eu já tiver um componente de modal próprio?

Você pode usar apenas o composable e criar seu próprio modal:

```vue
<script setup>
import { useCallStatus } from '@/composables/useCallStatus'

const { callStatus, isCalling, startCall, endCall } = useCallStatus()
</script>

<template>
  <!-- Seu modal customizado -->
  <YourCustomModal v-if="isCalling">
    <p>Status: {{ callStatus?.status }}</p>
    <button @click="endCall">Encerrar</button>
  </YourCustomModal>
</template>
```

### Como ajustar o intervalo de polling?

Edite `src/composables/useCallStatus.js`:

```javascript
// Polling a cada 3 segundos (em vez de 2)
pollInterval = setInterval(() => {
  checkCallStatus(id)
}, 3000)
```

### Posso usar WebSocket em vez de polling?

Sim! Você pode modificar o composable para usar WebSocket. O polling é mais simples de implementar inicialmente.

## 📝 Checklist de Integração

- [ ] Instalar dependências (`axios` se ainda não tiver)
- [ ] Configurar URL da API em `callApi.js`
- [ ] Adicionar botão de telefone no seu componente de chat
- [ ] Importar `useCallStatus` e `CallModal`
- [ ] Criar função `handleCall()` que chama `startCall()`
- [ ] Adicionar `<CallModal>` no template
- [ ] Testar integração com API real
- [ ] Ajustar estilos se necessário

## 🆘 Precisa de Ajuda?

Veja os exemplos completos em:
- `src/examples/CallExample.vue` - Exemplo básico
- `src/examples/ChatIntegrationExample.vue` - Exemplo de integração no chat
- `src/components/ChatWithCallButton.vue` - Componente completo pronto
