/**
 * Mock da API de chamadas para testes visuais
 * Simula diferentes estados de chamada sem precisar de backend
 */

let mockCallId = null
let mockCallStatus = null
let mockDuration = 0
let durationInterval = null

// Simula delay de rede
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

/**
 * Serviço MOCK para comunicação com a API de chamadas
 * Use este arquivo apenas para testes visuais
 */
export const callApiMock = {
  /**
   * Inicia uma nova chamada (simulado)
   * @param {string} phoneNumber - Número de telefone
   * @param {object} data - Dados adicionais
   * @returns {Promise<object>}
   */
  async initiateCall(phoneNumber, data = {}) {
    await delay(800) // Simula delay de rede

    mockCallId = `call-${Date.now()}`
    mockCallStatus = {
      callId: mockCallId,
      status: 'initiating',
      phoneNumber: phoneNumber,
      startedAt: new Date().toISOString()
    }

    // Simula progressão automática dos status
    this._simulateCallProgress()

    return {
      callId: mockCallId,
      status: 'initiating',
      phoneNumber: phoneNumber
    }
  },

  /**
   * Simula a progressão automática da chamada
   */
  _simulateCallProgress() {
    // Reseta duração
    mockDuration = 0

    // Sequência de status simulados
    const statusSequence = [
      { status: 'calling', delay: 1000 },
      { status: 'ringing', delay: 2000 },
      { status: 'connected', delay: 3000, startDuration: true }
    ]

    let currentIndex = 0

    const updateStatus = () => {
      if (currentIndex < statusSequence.length) {
        const current = statusSequence[currentIndex]
        
        mockCallStatus = {
          ...mockCallStatus,
          status: current.status
        }

        // Inicia contador de duração quando conectar
        if (current.startDuration) {
          durationInterval = setInterval(() => {
            mockDuration++
            if (mockCallStatus) {
              mockCallStatus = {
                ...mockCallStatus,
                duration: mockDuration
              }
            }
          }, 1000)
        }

        currentIndex++
      }
    }

    // Aplica cada status com delay
    statusSequence.forEach((item, index) => {
      setTimeout(() => {
        updateStatus()
      }, item.delay)
    })
  },

  /**
   * Obtém o status atual de uma chamada (simulado)
   * @param {string} callId - ID da chamada
   * @returns {Promise<object>}
   */
  async getCallStatus(callId) {
    await delay(300) // Simula delay de rede

    if (!mockCallStatus || mockCallStatus.callId !== callId) {
      throw new Error('Chamada não encontrada')
    }

    // Atualiza duração se estiver conectada
    if (mockCallStatus.status === 'connected' && durationInterval) {
      mockCallStatus = {
        ...mockCallStatus,
        duration: mockDuration
      }
    }

    return { ...mockCallStatus }
  },

  /**
   * Encerra uma chamada (simulado)
   * @param {string} callId - ID da chamada
   * @returns {Promise<object>}
   */
  async endCall(callId) {
    await delay(500) // Simula delay de rede

    // Para o contador de duração
    if (durationInterval) {
      clearInterval(durationInterval)
      durationInterval = null
    }

    // Atualiza status para encerrado
    mockCallStatus = {
      ...mockCallStatus,
      status: 'ended',
      endedAt: new Date().toISOString(),
      duration: mockDuration
    }

    return {
      callId: callId,
      status: 'ended'
    }
  },

  /**
   * Simula uma falha na chamada (para testes)
   */
  async simulateFailure() {
    if (mockCallStatus) {
      mockCallStatus = {
        ...mockCallStatus,
        status: 'failed'
      }
      if (durationInterval) {
        clearInterval(durationInterval)
        durationInterval = null
      }
    }
  },

  /**
   * Simula linha ocupada (para testes)
   */
  async simulateBusy() {
    if (mockCallStatus) {
      mockCallStatus = {
        ...mockCallStatus,
        status: 'busy'
      }
      if (durationInterval) {
        clearInterval(durationInterval)
        durationInterval = null
      }
    }
  },

  /**
   * Reseta o mock
   */
  reset() {
    if (durationInterval) {
      clearInterval(durationInterval)
      durationInterval = null
    }
    mockCallId = null
    mockCallStatus = null
    mockDuration = 0
  }
}
