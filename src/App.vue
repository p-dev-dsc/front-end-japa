<template>
  <div id="app">
    <header class="app-header">
      <h1>📞 Sistema de Chamadas</h1>
      <p>Exemplos de integração do sistema de chamadas telefônicas</p>
    </header>

    <main class="app-main">
      <div class="examples-grid">
        <!-- Exemplo 1: Chamada Simples -->
        <div class="example-card">
          <h2>Exemplo 1: Chamada Simples</h2>
          <CallExample />
        </div>

        <!-- Exemplo 2: Chat com Botão de Chamada -->
        <div class="example-card">
          <h2>Exemplo 2: Chat Completo</h2>
          <ChatIntegrationExample />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import CallExample from './examples/CallExample.vue'
import ChatIntegrationExample from './examples/ChatIntegrationExample.vue'
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: #f9fafb;
}

#app {
  min-height: 100vh;
}

.app-header {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: white;
  padding: 32px 24px;
  text-align: center;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.app-header h1 {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 8px;
  letter-spacing: -0.02em;
}

.app-header p {
  font-size: 16px;
  opacity: 0.9;
  font-weight: 400;
}

.app-main {
  max-width: 1400px;
  margin: 0 auto;
  padding: 32px 24px;
}

.examples-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(600px, 1fr));
  gap: 24px;
}

.example-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);
  border: 1px solid #e5e7eb;
}

.example-card h2 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #111827;
  letter-spacing: -0.01em;
}

@media (max-width: 768px) {
  .examples-grid {
    grid-template-columns: 1fr;
  }

  .app-header h1 {
    font-size: 24px;
  }

  .app-main {
    padding: 24px 16px;
  }
}
</style>
