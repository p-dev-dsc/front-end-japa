<template>
  <div class="status-icon" :class="`status-icon--${status}`">
    <!-- Calling / Ringing - Animação de pulsação -->
    <div
      v-if="['initiating', 'calling', 'ringing'].includes(status)"
      class="status-icon__pulse"
    >
      <PhoneIcon :size="48" />
    </div>

    <!-- Connected - Ícone estático -->
    <div v-else-if="status === 'connected'" class="status-icon__connected">
      <PhoneIcon :size="48" />
    </div>

    <!-- Ended / Completed - Check -->
    <div
      v-else-if="['ended', 'completed'].includes(status)"
      class="status-icon__check"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        :width="48"
        :height="48"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    </div>

    <!-- Failed / Busy / No Answer - X -->
    <div
      v-else-if="['failed', 'busy', 'no-answer', 'cancelled'].includes(status)"
      class="status-icon__error"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        :width="48"
        :height="48"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    </div>

    <!-- Default -->
    <div v-else class="status-icon__default">
      <PhoneIcon :size="48" />
    </div>
  </div>
</template>

<script setup>
import PhoneIcon from './PhoneIcon.vue'

defineProps({
  status: {
    type: String,
    default: 'initiating'
  }
})
</script>

<style scoped>
.status-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6366f1;
  width: 80px;
  height: 80px;
}

/* Animação de pulsação para calling/ringing */
.status-icon__pulse {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6366f1;
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.status-icon__pulse::before,
.status-icon__pulse::after {
  content: '';
  position: absolute;
  border: 2px solid #6366f1;
  border-radius: 50%;
  width: 80px;
  height: 80px;
  opacity: 0.4;
  animation: ripple 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.status-icon__pulse::before {
  animation-delay: 0s;
}

.status-icon__pulse::after {
  animation-delay: 1s;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.9;
    transform: scale(1.03);
  }
}

@keyframes ripple {
  0% {
    transform: scale(1);
    opacity: 0.6;
  }
  100% {
    transform: scale(1.8);
    opacity: 0;
  }
}

/* Connected - pulso suave */
.status-icon__connected {
  color: #10b981;
  animation: gentle-pulse 3s ease-in-out infinite;
}

@keyframes gentle-pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(0.98);
  }
}

/* Check e Error - sem animação especial */
.status-icon__check {
  color: #10b981;
  width: 64px;
  height: 64px;
}

.status-icon__error {
  color: #f59e0b;
  width: 64px;
  height: 64px;
}

.status-icon__default {
  opacity: 0.7;
}
</style>
