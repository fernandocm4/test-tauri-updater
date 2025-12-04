<script setup>

import { computed, onMounted, ref } from 'vue';

const websocket = ref(null);
const currentWeight = ref(null);
const rawData = ref(null);
const status = ref('Desconectado');
const statusPort = ref(false);
const newPort = ref(null);
const newBaud = ref(null);

const configMessage = ref(null);

const serverConnectedSerialNotRead = ref(null);

const statusClass = computed(() => {

    if (status.value === 'Conectado') {
        return 'text-success';
    } else if (status.value !== 'Conectado') {
        return 'text-danger';
    }

});

function connectWebSocket () {
    const wsUrl = 'ws://127.0.0.1:8765';
    websocket.value = new WebSocket(wsUrl);

    

    websocket.value.onopen = () => {
        status.value = 'Conectado';
        console.log("Conexão WebSocket aberta com o Driver.");
        console.log(websocket.value);
        
    };

    websocket.value.onmessage = (event) => {
        
        try {
            const data = JSON.parse(event.data);

            if (data.error) {
                status = 'Erro no Driver';
                console.error('Erro no Servidor: ', data.error);
                return;
            }

            console.log(data.peso)
            console.log(data.raw_data)

            currentWeight.value = data.peso;
            rawData.value = data.raw_data;

            statusPort.value = true;
            serverConnectedSerialNotRead.value = null;

        } catch (err) {
            if (status.value === 'Conectado') {
                serverConnectedSerialNotRead.value = 'Verifique se a porta COM está correta ou se o dispositivo está conectado.';
            }
            statusPort.value = false;
            console.error('Erro ao construir o JSON: ', err);
        }
    };

    websocket.value.onclose = () => {
        status.value = 'Desconectado';
        console.log('Conexão WebSocket fechada. Tentando reconectar em 3s...');
        statusPort.value = false;
        setTimeout(connectWebSocket, 3000);
    };

    websocket.onerror = (error) => {
        status.value = 'Erro de Conexão';
        console.error('Erro WebSocket: ', error);
    };
};

function sendConfiguration () {
    if (websocket.value && websocket.value.readyState === WebSocket.OPEN) {

        const command = {
            action: "configure",
            port: newPort.value,
            baud: newBaud.value
        };

        websocket.value.send(JSON.stringify(command));
        console.log(`Comando enviado: Configurar PORTA=${newPort.value}, BAUD=${newBaud.value}`);
    } else {
        console.log(websocket.value.readyState);
        console.warn('WebSocket não está aberto. Não foi possível configurar.');
    }
}


onMounted(connectWebSocket);
</script>

<template>
  <div  style="display: flex; flex-direction: column; justify-content: center; align-items: center;">



    <img class="w-150 h-35 mb-8" src="../assets/images/logo-empresa-sombra.png" alt="">

    <div class="mb-8 border-t border-b border-white w-full p-4">
        <h2 class="text-white text-center">Status server: <span :class="statusClass">{{ status }}</span></h2>
        <h1 class="text-white text-center">Peso Atual: {{ currentWeight }} kg</h1>
        <p class="text-white text-center">Último dado bruto recebido: {{ rawData }}</p>
    </div>

    <!-- <p v-if="configMessage" class="config-msg error-message">{{ configMessage }}</p> -->

    <form v-if="!statusPort" class="flex flex-col rounded-md items-center bg-white drop-shadow-2xl p-12 w-1/2 mb-4" @submit.prevent="sendConfiguration">

        <h3 class="mb-8 font-semibold text-xl text-black">Configure a porta serial</h3>

        <p class="mb-8">A porta serial é necessária para a comunicação com o dispositivo de pesagem, se você
            estiver utilizando o Windows ela estará disponível como 
            <span class="text-green-500">COM1</span>, 
            <span class="text-green-500">COM2</span>, 
            <span class="text-green-500">COM3</span> e assim por diante.
        </p>

        <input class="mb-4 border border-gray-800 rounded-xl shadow-md p-2" type="text" placeholder="Porta COM" v-model="newPort">
        <input class="mb-4 border border-gray-800 rounded-xl shadow-md p-2" type="text" placeholder="Baud Rate" v-model="newBaud">
        <button type="submit">Enviar</button>

    </form>

    <!-- SE STATUS PORT FOR FALSE -->
    <div v-if="!statusPort" class="flex flex-col rounded-md items-center bg-red-400 drop-shadow-2xl p-4 w-1/2 mb-4 ">
        <h2 class="text-center"><span>Porta desconectada ou desconhecida. Verifique as portas COM.</span></h2>
    </div>

    <!-- SE STATUS PORT FOR FALSE E SERIAL NOT READ FOR DIFERENTE DE NULL -->
    <div v-if="serverConnectedSerialNotRead && !statusPort" class="flex flex-col rounded-md items-center bg-amber-400 drop-shadow-2xl p-4 w-1/2">
        <h2 class="text-center">Erro de leitura: <span>{{ serverConnectedSerialNotRead }}</span></h2>
    </div>

    
  </div>
</template>

<style scoped>
.text-success { color: green; }
.text-danger { color: red; }


</style>