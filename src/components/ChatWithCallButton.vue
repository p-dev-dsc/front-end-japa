<template>
  <div class="chat-container">
    <!-- Header do Chat com informações do contato -->
    <div class="chat-header">
      <div class="chat-header__info">
        <div class="chat-header__avatar">
          {{ contactInitials }}
        </div>
        <div class="chat-header__details">
          <h3 class="chat-header__name">{{ contactName }}</h3>
          <p class="chat-header__phone">{{ formatPhone(phoneNumber) }}</p>
        </div>
      </div>
      
      <!-- Botão de Chamada ao lado do nome/telefone -->
      <button
        class="chat-header__call-btn"
        :disabled="isCalling"
        :class="{ 'chat-header__call-btn--calling': isCalling }"
        @click="handleStartCall"
        title="Iniciar chamada"
      >
        <PhoneIcon :size="20" />
        <span v-if="isCalling">Chamando...</span>
      </button>
    </div>

    <!-- Área de mensagens do chat -->
    <div class="chat-messages">
      <div
        v-for="message in messages"
        :key="message.id"
        class="chat-message"
        :class="{
          'chat-message--sent': message.type === 'sent',
          'chat-message--received': message.type === 'received'
        }"
      >
        <div class="chat-message__content">
          {{ message.text }}
        </div>
        <div class="chat-message__time">
          {{ formatTime(message.timestamp) }}
        </div>
      </div>
    </div>

    <!-- Área de input de mensagem -->
    <div class="chat-input-area">
      <input
        v-model="newMessage"
        type="text"
        placeholder="Digite sua mensagem..."
        class="chat-input"
        @keyup.enter="sendMessage"
      />
      <button class="chat-send-btn" @click="sendMessage">
        <SendIcon />
      </button>
    </div>

    <!-- Modal de Chamada (aparece automaticamente quando isCalling = true) -->
    <CallModal
      :is-calling="isCalling"
      :call-status="callStatus"
      :error="error"
      @close="handleCloseModal"
      @end-call="handleEndCall"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
// Usando MOCK para testes visuais (sem API real)
// Para usar API real, troque para: import { useCallStatus } from '@/composables/useCallStatus'
import { useCallStatus } from '@/composables/useCallStatusMock'
import CallModal from '@/components/CallModal.vue'
import PhoneIcon from '@/components/icons/PhoneIcon.vue'
import SendIcon from '@/components/icons/SendIcon.vue'

// Props - você receberá essas informações do seu componente pai
const props = defineProps({
  phoneNumber: {
    type: String,
    required: true
  },
  contactName: {
    type: String,
    default: 'Contato'
  },
  messages: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['send-message'])

const newMessage = ref('')

// Integra o sistema de chamadas
const {
  callStatus,
  isCalling,
  error,
  startCall,
  endCall,
  resetCall
} = useCallStatus()

// Inicia a chamada quando o botão é clicado
const handleStartCall = async () => {
  if (!props.phoneNumber) return

  resetCall()
  
  const result = await startCall(props.phoneNumber, {
    // Adicione qualquer contexto adicional necessário
    // Ex: userId, conversationId, etc.
  })

  if (!result.success) {
    console.error('Erro ao iniciar chamada:', result.error)
  }
}

// Encerra a chamada
const handleEndCall = async () => {
  await endCall()
  setTimeout(() => {
    resetCall()
  }, 2000)
}

// Fecha o modal quando permitido
const handleCloseModal = () => {
  resetCall()
}

// Funções auxiliares
const contactInitials = computed(() => {
  const names = props.contactName.split(' ')
  if (names.length >= 2) {
    return (names[0][0] + names[1][0]).toUpperCase()
  }
  return props.contactName.substring(0, 2).toUpperCase()
})

const formatPhone = (phone) => {
  if (!phone) return ''
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 11) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`
  }
  return phone
}

const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  return date.toLocaleTimeString('pt-BR', { 
    hour: '2-digit', 
    minute: '2-digit' 
  })
}

const sendMessage = () => {
  if (!newMessage.value.trim()) return
  
  emit('send-message', {
    text: newMessage.value,
    phoneNumber: props.phoneNumber
  })
  
  newMessage.value = ''
}
</script>

<style scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #f5f5f5;
}

/* Header do Chat */
.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: white;
  border-bottom: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.chat-header__info {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.chat-header__avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 18px;
}

.chat-header__details {
  flex: 1;
}

.chat-header__name {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
}

.chat-header__phone {
  margin: 4px 0 0 0;
  font-size: 14px;
  color: #6b7280;
}

/* Botão de Chamada no Header */
.chat-header__call-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 4px rgba(99, 102, 241, 0.25), 0 1px 2px rgba(99, 102, 241, 0.15);
  letter-spacing: -0.01em;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
}

.chat-header__call-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(99, 102, 241, 0.3), 0 2px 4px rgba(99, 102, 241, 0.2);
}

.chat-header__call-btn:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: 0 1px 2px rgba(99, 102, 241, 0.2);
}

.chat-header__call-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.chat-header__call-btn--calling {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  box-shadow: 0 2px 4px rgba(16, 185, 129, 0.3), 0 1px 2px rgba(16, 185, 129, 0.2);
  animation: pulse-glow 2s ease-in-out infinite;
}

.chat-header__call-btn--calling:hover {
  box-shadow: 0 4px 8px rgba(16, 185, 129, 0.4), 0 2px 4px rgba(16, 185, 129, 0.3);
}

@keyframes pulse-glow {
  0%, 100% {
    box-shadow: 0 2px 4px rgba(16, 185, 129, 0.3), 0 1px 2px rgba(16, 185, 129, 0.2);
  }
  50% {
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.5), 0 2px 6px rgba(16, 185, 129, 0.3);
  }
}

/* Área de Mensagens */
.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.chat-message {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 12px;
  word-wrap: break-word;
}

.chat-message--sent {
  align-self: flex-end;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-bottom-right-radius: 4px;
}

.chat-message--received {
  align-self: flex-start;
  background: white;
  color: #1f2937;
  border-bottom-left-radius: 4px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.chat-message__content {
  margin-bottom: 4px;
  line-height: 1.5;
}

.chat-message__time {
  font-size: 11px;
  opacity: 0.7;
  text-align: right;
}

.chat-message--received .chat-message__time {
  text-align: left;
}

/* Área de Input */
.chat-input-area {
  display: flex;
  gap: 12px;
  padding: 16px 20px;
  background: white;
  border-top: 1px solid #e5e7eb;
}

.chat-input {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 24px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.chat-input:focus {
  border-color: #667eea;
}

.chat-send-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.chat-send-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 8px rgba(102, 126, 234, 0.4);
}
</style>
