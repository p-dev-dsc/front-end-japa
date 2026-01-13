<template>
  <div class="call-example">
    <div class="call-example__form">
      <label for="phone-number">Número de Telefone:</label>
      <input
        id="phone-number"
        v-model="phoneNumber"
        type="tel"
        placeholder="(00) 00000-0000"
        class="call-example__input"
      />
      
      <button
        class="call-example__button"
        :disabled="isCalling || !phoneNumber"
        @click="handleStartCall"
      >
        <PhoneIcon />
        <span>{{ isCalling ? 'Chamando...' : 'Iniciar Chamada' }}</span>
      </button>
    </div>

    <!-- Modal de Chamada -->
    <CallModal
      :is-calling="isCalling"
      :call-status="callStatus"
      :error="error"
      :allow-close="false"
      @close="handleCloseModal"
      @end-call="handleEndCall"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
// Usando MOCK para testes visuais (sem API real)
// Para usar API real, troque para: import { useCallStatus } from '@/composables/useCallStatus'
import { useCallStatus } from '@/composables/useCallStatusMock'
import CallModal from '@/components/CallModal.vue'
import PhoneIcon from '@/components/icons/PhoneIcon.vue'

const phoneNumber = ref('')

// Usa o composable para gerenciar o estado da chamada
const {
  callStatus,
  isCalling,
  error,
  startCall,
  endCall,
  resetCall
} = useCallStatus()

const handleStartCall = async () => {
  if (!phoneNumber.value) return

  // Limpa qualquer estado anterior
  resetCall()

  // Inicia a chamada
  const result = await startCall(phoneNumber.value, {
    // Você pode adicionar dados adicionais aqui
    // ex: userId, contextId, etc.
  })

  if (!result.success) {
    console.error('Erro ao iniciar chamada:', result.error)
  }
}

const handleEndCall = async () => {
  await endCall()
  
  // Aguarda um pouco antes de fechar o modal
  setTimeout(() => {
    resetCall()
  }, 2000)
}

const handleCloseModal = () => {
  resetCall()
}
</script>

<style scoped>
.call-example {
  padding: 0;
}

.call-example__form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.call-example__input {
  padding: 12px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.2s;
}

.call-example__input:focus {
  outline: none;
  border-color: #667eea;
}

.call-example__button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.call-example__button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.call-example__button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
