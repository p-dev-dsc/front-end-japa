import { ref, onUnmounted } from 'vue'
// Para usar o mock (testes visuais), descomente a linha abaixo e comente a seguinte:
// import { callApiMock as callApi } from '@/services/callApiMock'
import { callApi } from '@/services/callApi'

/**
 * Composable para gerenciar o status de uma chamada telefônica
 * Faz polling automático na API para verificar atualizações
 */
export function useCallStatus() {
  const callStatus = ref(null)
  const isCalling = ref(false)
  const error = ref(null)
  let pollInterval = null
  let callId = null

  /**
   * Inicia uma nova chamada
   * @param {string} phoneNumber - Número de telefone para chamar
   * @param {object} additionalData - Dados adicionais para a chamada
   */
  const startCall = async (phoneNumber, additionalData = {}) => {
    try {
      error.value = null
      isCalling.value = true
      callStatus.value = { status: 'initiating', phoneNumber }

      // Envia requisição para iniciar a chamada
      const response = await callApi.initiateCall(phoneNumber, additionalData)
      callId = response.callId || response.id

      // Inicia o polling para monitorar o status
      startPolling(callId)

      return { success: true, callId }
    } catch (err) {
      error.value = err.message || 'Erro ao iniciar chamada'
      isCalling.value = false
      callStatus.value = null
      return { success: false, error: error.value }
    }
  }

  /**
   * Inicia o polling para verificar o status da chamada
   * @param {string} id - ID da chamada
   */
  const startPolling = (id) => {
    // Limpa qualquer polling anterior
    stopPolling()

    // Faz a primeira verificação imediatamente
    checkCallStatus(id)

    // Configura polling a cada 2 segundos (ajuste conforme necessário)
    pollInterval = setInterval(() => {
      checkCallStatus(id)
    }, 2000)
  }

  /**
   * Verifica o status atual da chamada na API
   * @param {string} id - ID da chamada
   */
  const checkCallStatus = async (id) => {
    try {
      const status = await callApi.getCallStatus(id)
      callStatus.value = status

      // Para o polling se a chamada foi finalizada
      if (['ended', 'completed', 'failed', 'busy', 'no-answer'].includes(status.status)) {
        stopPolling()
        isCalling.value = false
      }
    } catch (err) {
      console.error('Erro ao verificar status da chamada:', err)
      error.value = err.message || 'Erro ao verificar status da chamada'
      
      // Para o polling em caso de erro persistente
      if (err.response?.status === 404) {
        stopPolling()
        isCalling.value = false
      }
    }
  }

  /**
   * Encerra a chamada manualmente
   */
  const endCall = async () => {
    if (!callId) return

    try {
      await callApi.endCall(callId)
      stopPolling()
      isCalling.value = false
      callStatus.value = { ...callStatus.value, status: 'ended' }
    } catch (err) {
      error.value = err.message || 'Erro ao encerrar chamada'
    }
  }

  /**
   * Para o polling
   */
  const stopPolling = () => {
    if (pollInterval) {
      clearInterval(pollInterval)
      pollInterval = null
    }
  }

  /**
   * Reseta o estado da chamada
   */
  const resetCall = () => {
    stopPolling()
    callStatus.value = null
    isCalling.value = false
    error.value = null
    callId = null
  }

  // Limpa o polling quando o componente é desmontado
  onUnmounted(() => {
    stopPolling()
  })

  return {
    callStatus,
    isCalling,
    error,
    startCall,
    endCall,
    resetCall,
    stopPolling
  }
}
