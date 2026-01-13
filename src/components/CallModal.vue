<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isCalling || callStatus"
        class="call-modal-overlay"
        @click.self="handleOverlayClick"
      >
        <div class="call-modal">
          <!-- Header -->
          <div class="call-modal__header">
            <div class="call-modal__title">
              <PhoneIcon class="call-modal__icon" />
              <span>Chamada em Andamento</span>
            </div>
            <button
              v-if="canClose"
              class="call-modal__close"
              @click="handleClose"
              aria-label="Fechar"
            >
              <CloseIcon />
            </button>
          </div>

          <!-- Content -->
          <div class="call-modal__content">
            <!-- Número do telefone -->
            <div class="call-modal__phone">
              {{ formatPhoneNumber(callStatus?.phoneNumber) }}
            </div>

            <!-- Status da chamada -->
            <div class="call-modal__status">
              <StatusIcon :status="callStatus?.status" />
              <span class="status-text">{{ statusText }}</span>
            </div>

            <!-- Duração da chamada (quando conectada) -->
            <div
              v-if="callStatus?.status === 'connected'"
              class="call-modal__duration"
            >
              {{ formatDuration(callStatus?.duration || 0) }}
            </div>

            <!-- Erro -->
            <div v-if="error" class="call-modal__error">
              <AlertIcon />
              <span>{{ error }}</span>
            </div>
          </div>

          <!-- Actions -->
          <div class="call-modal__actions">
            <button
              v-if="callStatus?.status === 'connected' || callStatus?.status === 'ringing'"
              class="call-modal__btn call-modal__btn--end"
              @click="handleEndCall"
            >
              <PhoneOffIcon />
              <span>Encerrar Chamada</span>
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'
import PhoneIcon from '@/components/icons/PhoneIcon.vue'
import CloseIcon from '@/components/icons/CloseIcon.vue'
import PhoneOffIcon from '@/components/icons/PhoneOffIcon.vue'
import AlertIcon from '@/components/icons/AlertIcon.vue'
import StatusIcon from '@/components/icons/StatusIcon.vue'

const props = defineProps({
  isCalling: {
    type: Boolean,
    default: false
  },
  callStatus: {
    type: Object,
    default: null
  },
  error: {
    type: String,
    default: null
  },
  allowClose: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'end-call'])

const statusText = computed(() => {
  const statusMap = {
    'initiating': 'Iniciando chamada...',
    'calling': 'Ligando...',
    'ringing': 'Tocando...',
    'answered': 'Atendida',
    'connected': 'Em chamada',
    'ended': 'Chamada encerrada',
    'completed': 'Chamada concluída',
    'failed': 'Chamada falhou',
    'busy': 'Linha ocupada',
    'no-answer': 'Sem resposta',
    'cancelled': 'Chamada cancelada'
  }

  return statusMap[props.callStatus?.status] || 'Processando...'
})

const canClose = computed(() => {
  // Permite fechar apenas se permitido ou se a chamada foi finalizada
  if (props.allowClose) return true
  
  const finalStatuses = ['ended', 'completed', 'failed', 'busy', 'no-answer', 'cancelled']
  return finalStatuses.includes(props.callStatus?.status)
})

const formatPhoneNumber = (phone) => {
  if (!phone) return ''
  
  // Remove caracteres não numéricos
  const cleaned = phone.replace(/\D/g, '')
  
  // Formata como (XX) XXXXX-XXXX
  if (cleaned.length === 11) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`
  }
  
  // Formata como (XX) XXXX-XXXX
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)}-${cleaned.slice(6)}`
  }
  
  return phone
}

const formatDuration = (seconds) => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

const handleClose = () => {
  if (canClose.value) {
    emit('close')
  }
}

const handleOverlayClick = () => {
  if (canClose.value) {
    handleClose()
  }
}

const handleEndCall = () => {
  emit('end-call')
}
</script>

<style scoped>
/* Variáveis CSS para tema consistente */
.call-modal-overlay {
  --overlay-bg: rgba(0, 0, 0, 0.75);
  --modal-bg: #ffffff;
  --primary-gradient: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  --success-color: #10b981;
  --error-color: #ef4444;
  --text-primary: #111827;
  --text-secondary: #6b7280;
  --border-color: #e5e7eb;
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

.call-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--overlay-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  backdrop-filter: blur(8px);
  padding: 20px;
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.call-modal {
  background: var(--modal-bg);
  border-radius: 20px;
  padding: 0;
  max-width: 420px;
  width: 100%;
  box-shadow: var(--shadow-xl);
  animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(24px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.call-modal__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  background: var(--primary-gradient);
  position: relative;
}

.call-modal__header::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
}

.call-modal__title {
  display: flex;
  align-items: center;
  gap: 10px;
  color: white;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.call-modal__icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.call-modal__close {
  background: rgba(255, 255, 255, 0.15);
  border: none;
  border-radius: 8px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  color: white;
  flex-shrink: 0;
}

.call-modal__close:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: scale(1.05);
}

.call-modal__close:active {
  transform: scale(0.95);
}

.call-modal__content {
  text-align: center;
  padding: 32px 24px;
  color: var(--text-primary);
}

.call-modal__phone {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 32px;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
}

.call-modal__status {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.status-text {
  font-size: 16px;
  font-weight: 500;
  color: var(--text-secondary);
  letter-spacing: -0.01em;
}

.call-modal__duration {
  font-size: 56px;
  font-weight: 300;
  font-variant-numeric: tabular-nums;
  margin: 24px 0;
  font-family: -apple-system, BlinkMacSystemFont, 'SF Mono', 'Monaco', 'Cascadia Code', 'Roboto Mono', monospace;
  color: var(--text-primary);
  letter-spacing: -0.03em;
  line-height: 1;
}

.call-modal__error {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 12px;
  padding: 14px 16px;
  margin-top: 20px;
  color: #991b1b;
  font-size: 14px;
  font-weight: 500;
}

.call-modal__error svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  color: var(--error-color);
}

.call-modal__actions {
  padding: 0 24px 24px;
  display: flex;
  justify-content: center;
  gap: 12px;
}

.call-modal__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 28px;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  color: white;
  letter-spacing: -0.01em;
  min-width: 160px;
}

.call-modal__btn--end {
  background: var(--error-color);
  box-shadow: 0 4px 6px -1px rgba(239, 68, 68, 0.3), 0 2px 4px -1px rgba(239, 68, 68, 0.2);
}

.call-modal__btn--end:hover {
  background: #dc2626;
  transform: translateY(-1px);
  box-shadow: 0 6px 12px -2px rgba(239, 68, 68, 0.4), 0 4px 6px -1px rgba(239, 68, 68, 0.3);
}

.call-modal__btn--end:active {
  transform: translateY(0);
  box-shadow: 0 2px 4px -1px rgba(239, 68, 68, 0.3);
}

/* Transitions */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .call-modal,
.modal-leave-active .call-modal {
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-enter-from .call-modal,
.modal-leave-to .call-modal {
  transform: translateY(24px) scale(0.95);
  opacity: 0;
}

/* Responsividade */
@media (max-width: 480px) {
  .call-modal {
    max-width: 100%;
    border-radius: 16px 16px 0 0;
    margin-top: auto;
    margin-bottom: 0;
  }

  .call-modal__phone {
    font-size: 24px;
  }

  .call-modal__duration {
    font-size: 48px;
  }

  .call-modal__content {
    padding: 24px 20px;
  }

  .call-modal__actions {
    padding: 0 20px 20px;
  }

  .call-modal__btn {
    min-width: 140px;
    padding: 12px 24px;
  }
}
</style>
