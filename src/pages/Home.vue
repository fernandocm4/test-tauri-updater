<template>
  <div>
    <h2>Balança Status: <span :class="statusClass">{{ status }}</span></h2>
    <h1>Peso Atual: {{ currentWeight }} kg</h1>
    <p>Último dado bruto recebido: {{ rawData }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      websocket: null,
      currentWeight: 'Aguardando...',
      rawData: '',
      status: 'Desconectado',
    };
  },

  computed: {
    statusClass() {
      return {
        'text-success': this.status === 'Conectado',
        'text-danger': this.status !== 'Conectado',
      };
    },
  },

  mounted() {
    this.connectWebSocket();
  },

  methods: {
    connectWebSocket() {
      // Endereço do servidor Python (mesmo host e porta)
      const wsUrl = 'ws://127.0.0.1:8765'; 
      this.websocket = new WebSocket(wsUrl);

      console.log(this.websocket);

      this.websocket.onopen = () => {
        this.status = 'Conectado';
        console.log('Conexão WebSocket aberta com o Driver Python.');
      };

      this.websocket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          if (data.error) {
             this.status = 'Erro no Driver';
             console.error('Erro do Servidor:', data.error);
             return;
          }

          // Atualiza os dados na interface
          this.currentWeight = data.peso;
          this.rawData = data.raw_data;
          
        } catch (e) {
          console.error('Erro ao parsear JSON:', e);
        }
      };

      this.websocket.onclose = () => {
        this.status = 'Desconectado';
        console.log('Conexão WebSocket fechada. Tentando reconectar em 3s...');
        // Tenta reconectar após 3 segundos
        setTimeout(this.connectWebSocket, 3000);
      };

      this.websocket.onerror = (error) => {
        this.status = 'Erro de Conexão';
        console.error('Erro WebSocket:', error);
      };
    },
  },
};
</script>

<style scoped>
.text-success { color: green; }
.text-danger { color: red; }
</style>