# Sistema de Chamadas Telefônicas

Sistema completo para gerenciar chamadas telefônicas com interface moderna e polling automático.

## 📁 Estrutura de Arquivos

```
src/
├── composables/
│   └── useCallStatus.js      # Composable para gerenciar estado da chamada
├── services/
│   └── callApi.js            # Serviço para comunicação com API C#
├── components/
│   ├── CallModal.vue         # Modal principal da chamada
│   └── icons/
│       ├── PhoneIcon.vue
│       ├── PhoneOffIcon.vue
│       ├── CloseIcon.vue
│       ├── AlertIcon.vue
│       └── StatusIcon.vue    # Ícone animado baseado no status
└── examples/
    └── CallExample.vue       # Exemplo de uso
```

## 🚀 Como Usar

### 1. Instalação de Dependências

Certifique-se de ter o `axios` instalado:

```bash
npm install axios
```

### 2. Configurar a API

Edite `src/services/callApi.js` e ajuste a URL base da API:

```javascript
const api = axios.create({
  baseURL: 'https://sua-api.com/api', // Altere aqui
  timeout: 10000
})
```

### 3. Integração com seu Componente

```vue
<template>
  <div>
    <!-- Seu botão de telefone existente -->
    <button @click="handleCall">
      <PhoneIcon />
    </button>

    <!-- Modal de chamada -->
    <CallModal
      :is-calling="isCalling"
      :call-status="callStatus"
      :error="error"
      @close="handleClose"
      @end-call="handleEndCall"
    />
  </div>
</template>

<script setup>
import { useCallStatus } from '@/composables/useCallStatus'
import CallModal from '@/components/CallModal.vue'

const {
  callStatus,
  isCalling,
  error,
  startCall,
  endCall,
  resetCall
} = useCallStatus()

const handleCall = async () => {
  const phoneNumber = '11999999999' // Obtenha do seu contexto
  await startCall(phoneNumber, {
    // Dados adicionais se necessário
    userId: 123,
    contextId: 456
  })
}

const handleEndCall = async () => {
  await endCall()
  setTimeout(() => resetCall(), 2000)
}

const handleClose = () => {
  resetCall()
}
</script>
```

## 🔌 API C# - Endpoints Esperados

A API deve fornecer os seguintes endpoints:

### POST `/api/calls/initiate`

Inicia uma nova chamada.

**Request:**
```json
{
  "phoneNumber": "11999999999",
  "userId": 123,
  "contextId": 456
}
```

**Response:**
```json
{
  "callId": "abc-123-def",
  "status": "initiating",
  "phoneNumber": "11999999999"
}
```

### GET `/api/calls/{callId}/status`

Obtém o status atual da chamada.

**Response:**
```json
{
  "callId": "abc-123-def",
  "status": "connected", // ou "ringing", "ended", etc.
  "phoneNumber": "11999999999",
  "duration": 125, // em segundos (quando conectada)
  "startedAt": "2024-01-01T10:00:00Z",
  "endedAt": null
}
```

### POST `/api/calls/{callId}/end`

Encerra uma chamada.

**Response:**
```json
{
  "callId": "abc-123-def",
  "status": "ended"
}
```

## 📊 Status da Chamada

O sistema suporta os seguintes status:

- `initiating` - Chamada sendo iniciada
- `calling` - Ligando
- `ringing` - Tocando
- `answered` - Atendida
- `connected` - Em chamada (conectada)
- `ended` - Chamada encerrada
- `completed` - Chamada concluída com sucesso
- `failed` - Falha na chamada
- `busy` - Linha ocupada
- `no-answer` - Sem resposta
- `cancelled` - Cancelada

## ⚙️ Configurações

### Intervalo de Polling

Por padrão, o sistema faz polling a cada 2 segundos. Para alterar, edite `src/composables/useCallStatus.js`:

```javascript
pollInterval = setInterval(() => {
  checkCallStatus(id)
}, 2000) // Altere o valor (em milissegundos)
```

### Timeout da API

Configure o timeout em `src/services/callApi.js`:

```javascript
const api = axios.create({
  timeout: 10000 // 10 segundos (em milissegundos)
})
```

## 🎨 Personalização

### Cores do Modal

Edite `src/components/CallModal.vue` no estilo:

```css
.call-modal {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  /* Altere as cores conforme necessário */
}
```

### Formatação de Telefone

A formatação está em `CallModal.vue`. Ajuste a função `formatPhoneNumber` se necessário.

## 🔍 Exemplo de Uso Completo

Veja `src/examples/CallExample.vue` para um exemplo completo de implementação.

## 📝 Notas

- O polling para automaticamente quando a chamada atinge um status final
- O modal só pode ser fechado quando a chamada termina (ou se `allow-close` for true)
- A duração da chamada só é exibida quando o status é `connected`
- Erros são exibidos automaticamente no modal
