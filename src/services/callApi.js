import axios from 'axios'

const api = axios.create({
  baseURL: process.env.VUE_APP_API_URL || 'https://api.exemplo.com/api',
  timeout: 10000
})

/**
 * Serviço para comunicação com a API de chamadas
 * Adapte as rotas conforme sua API C#
 */
export const callApi = {
  /**
   * Inicia uma nova chamada
   * @param {string} phoneNumber - Número de telefone
   * @param {object} data - Dados adicionais
   * @returns {Promise<object>}
   */
  async initiateCall(phoneNumber, data = {}) {
    const response = await api.post('/calls/initiate', {
      phoneNumber,
      ...data
    })
    return response.data
  },

  /**
   * Obtém o status atual de uma chamada
   * @param {string} callId - ID da chamada
   * @returns {Promise<object>}
   */
  async getCallStatus(callId) {
    const response = await api.get(`/calls/${callId}/status`)
    return response.data
  },

  /**
   * Encerra uma chamada
   * @param {string} callId - ID da chamada
   * @returns {Promise<object>}
   */
  async endCall(callId) {
    const response = await api.post(`/calls/${callId}/end`)
    return response.data
  }
}
