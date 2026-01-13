<template>
  <div>
    <!-- Botão Simples - Use este se quiser apenas o botão -->
    <button
      class="call-button-simple"
      :class="{
        'call-button-simple--calling': isCalling,
        'call-button-simple--disabled': disabled
      }"
      :disabled="disabled || isCalling"
      @click="handleClick"
      :title="isCalling ? 'Chamando...' : 'Iniciar chamada'"
    >
      <PhoneIcon :size="iconSize" />
      <span v-if="showLabel">
        {{ isCalling ? 'Chamando...' : label }}
      </span>
    </button>

    <!-- Modal automático -->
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
// Para usar com MOCK (testes visuais), troque a importação:
// import { useCallStatus } from '@/composables/useCallStatusMock'
import { useCallStatus } from '@/composables/useCallStatus'
import CallModal from '@/components/CallModal.vue'
import PhoneIcon from '@/components/icons/PhoneIcon.vue'

const props = defineProps({
  phoneNumber: {
    type: String,
    required: true
  },
  label: {
    type: String,
    default: 'Ligar'
  },
  showLabel: {
    type: Boolean,
    default: false
  },
  iconSize: {
    type: [String, Number],
    default: 20
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['call-started', 'call-ended'])

const {
  callStatus,
  isCalling,
  error,
  startCall,
  endCall,
  resetCall
} = useCallStatus()

const handleClick = async () => {
  if (!props.phoneNumber) return

  const result = await startCall(props.phoneNumber)
  
  if (result.success) {
    emit('call-started', result.callId)
  }
}

const handleEndCall = async () => {
  await endCall()
  emit('call-ended')
  setTimeout(() => {
    resetCall()
  }, 2000)
}

const handleClose = () => {
  resetCall()
}
</script>

<style scoped>
.call-button-simple {
  display: inline-flex;
  align-items: center;
  justify-content: center;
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

.call-button-simple:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(99, 102, 241, 0.3), 0 2px 4px rgba(99, 102, 241, 0.2);
}

.call-button-simple:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: 0 1px 2px rgba(99, 102, 241, 0.2);
}

.call-button-simple:disabled,
.call-button-simple--disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.call-button-simple--calling {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  box-shadow: 0 2px 4px rgba(16, 185, 129, 0.3), 0 1px 2px rgba(16, 185, 129, 0.2);
  animation: pulse-glow 2s ease-in-out infinite;
}

.call-button-simple--calling:hover {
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

/* Versão apenas ícone (sem label) */
.call-button-simple:not(:has(span)) {
  width: 40px;
  height: 40px;
  padding: 0;
  border-radius: 50%;
}
</style>
