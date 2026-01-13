<template>
  <div class="chat-integration-example">
    <h2>Exemplo de Integração - Chat SMS com Botão de Chamada</h2>
    <p>Este exemplo mostra como integrar o botão de chamada em um chat existente.</p>

    <div class="example-container">
      <!-- Componente de Chat Completo -->
      <ChatWithCallButton
        :phone-number="selectedContact.phone"
        :contact-name="selectedContact.name"
        :messages="messages"
        @send-message="handleSendMessage"
      />
    </div>

    <div class="integration-notes">
      <h3>Como integrar no seu código existente:</h3>
      <ol>
        <li>
          <strong>Adicione o botão de telefone no header do chat:</strong>
          <pre><code>&lt;button @click="handleStartCall"&gt;
  &lt;PhoneIcon /&gt;
&lt;/button&gt;</code></pre>
        </li>
        <li>
          <strong>Importe o composable useCallStatus:</strong>
          <pre><code>import { useCallStatus } from '@/composables/useCallStatus'

const { isCalling, callStatus, startCall, endCall } = useCallStatus()</code></pre>
        </li>
        <li>
          <strong>Adicione o CallModal no template:</strong>
          <pre><code>&lt;CallModal
  :is-calling="isCalling"
  :call-status="callStatus"
  @end-call="handleEndCall"
/&gt;</code></pre>
        </li>
        <li>
          <strong>Crie a função que inicia a chamada:</strong>
          <pre><code>const handleStartCall = async () => {
  await startCall(phoneNumber, {
    // Dados adicionais se necessário
  })
}</code></pre>
        </li>
      </ol>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ChatWithCallButton from '@/components/ChatWithCallButton.vue'

// Dados de exemplo
const selectedContact = ref({
  name: 'João Silva',
  phone: '11987654321'
})

const messages = ref([
  {
    id: 1,
    type: 'received',
    text: 'Olá! Tudo bem?',
    timestamp: new Date(Date.now() - 3600000)
  },
  {
    id: 2,
    type: 'sent',
    text: 'Oi! Tudo certo, obrigado!',
    timestamp: new Date(Date.now() - 3500000)
  },
  {
    id: 3,
    type: 'received',
    text: 'Preciso falar com você sobre um assunto importante.',
    timestamp: new Date(Date.now() - 3400000)
  }
])

const handleSendMessage = (data) => {
  messages.value.push({
    id: messages.value.length + 1,
    type: 'sent',
    text: data.text,
    timestamp: new Date()
  })
  
  // Aqui você enviaria para sua API
  console.log('Enviando mensagem:', data)
}
</script>

<style scoped>
.chat-integration-example {
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.example-container {
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  overflow: hidden;
  height: 600px;
  margin: 24px 0;
  background: white;
}

.integration-notes {
  margin-top: 32px;
  padding: 24px;
  background: #f9fafb;
  border-radius: 8px;
  border-left: 4px solid #667eea;
}

.integration-notes h3 {
  margin-top: 0;
  color: #1f2937;
}

.integration-notes ol {
  margin: 16px 0;
  padding-left: 24px;
}

.integration-notes li {
  margin: 12px 0;
  line-height: 1.6;
}

.integration-notes pre {
  background: #1f2937;
  color: #f9fafb;
  padding: 12px;
  border-radius: 6px;
  overflow-x: auto;
  margin: 8px 0;
}

.integration-notes code {
  font-family: 'Courier New', monospace;
  font-size: 14px;
}
</style>
