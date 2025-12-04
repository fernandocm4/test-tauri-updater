<script setup>

import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { SerialPort } from "tauri-plugin-serialplugin-api";
import { getData, storeData } from '../config/store';

const currentWeight = ref(null);
const status = ref('Desconectado');

const serialPort = ref(null);
const baudRate = ref(null);

const port = ref(null);
const statusPort = ref(false);
const availablePorts = ref(null);

const statusClass = computed(() => {

    if (status.value === 'Conectado') {
        return 'text-success';
    } else if (status.value !== 'Conectado') {
        return 'text-danger';
    }

});

function configurePort() {
    const porta = new SerialPort({
        path: serialPort.value,
        baudRate: baudRate.value
    });

    port.value = porta;

    storeData(serialPort.value, baudRate.value);

    readSerial();
};

async function readSerial() {
    try {
        await port.value.open();
        await port.value.startListening();

        status.value = 'Conectado'
        statusPort.value = true;



        const portData = await port.value.listen((data) => {
            currentWeight.value = data;
            console.log("Dados recebidos: ", currentWeight.value);
        });
    } catch (err) {
        console.error(`Não foi possível identificar a porta selecionada, ${serialPort.value}. Erro: `, err);
    }
}

onMounted(async () => {



    const data = await getData();

    

    if (data.serialPort && data.baudRate) {
        serialPort.value = data.serialPort;
        baudRate.value = data.baudRate;

        const porta = new SerialPort({
            path: serialPort.value,
            baudRate: baudRate.value
        });

        port.value = porta;
    }



    console.log("Porta definida do arquivo: ", serialPort.value);
    console.log("Baud rate definido do arquivo: ", baudRate.value);



    availablePorts.value = await SerialPort.available_ports();

    console.log("Portas COM disponíveis: ", availablePorts.value);

    readSerial();
});

onUnmounted(async () => {
    await port.value.cancelListen();
    await port.value.close();
});

</script>

<template>
    <div style="display: flex; flex-direction: column; justify-content: center; align-items: center;">



        <img class="w-150 h-35 mb-8" src="../assets/images/logo-empresa-sombra.png" alt="">

        <div v-if="statusPort" class="mb-8 border-t border-b border-white w-full p-4">
            <h2 class="text-white text-center">Status server: <span :class="statusClass">{{ status }}</span></h2>
            <h1 class="text-white text-center">Peso Atual: {{ currentWeight }} kg</h1>
            <p class="text-white text-center">Último dado bruto recebido: Não aplicavel</p>
        </div>

        <!-- <p v-if="configMessage" class="config-msg error-message">{{ configMessage }}</p> -->

        <form v-if="!statusPort" class="flex flex-col rounded-md items-center bg-white drop-shadow-2xl p-12 w-1/2 mb-4"
            @submit.prevent="configurePort">

            <h3 class="mb-8 font-semibold text-xl text-black">Configure a porta serial</h3>

            <p class="mb-8">A porta serial é necessária para a comunicação com o dispositivo de pesagem, se você
                estiver utilizando o Windows ela estará disponível como
                <span class="text-green-500">COM1</span>,
                <span class="text-green-500">COM2</span>,
                <span class="text-green-500">COM3</span> e assim por diante.
            </p>

            <input class="mb-4 border border-gray-800 rounded-xl shadow-md p-2" type="text" placeholder="Porta COM"
                v-model="serialPort">
            <input class="mb-4 border border-gray-800 rounded-xl shadow-md p-2" type="number" placeholder="Baud Rate"
                v-model="baudRate">
            <button type="submit">Enviar</button>

        </form>

        <!-- SE STATUS PORT FOR FALSE -->
        <div v-if="!statusPort"
            class="flex flex-col rounded-md items-center bg-red-400 drop-shadow-2xl p-4 w-1/2 mb-4 ">
            <h2 class="text-center"><span>Porta desconectada ou desconhecida. Verifique as portas COM.</span></h2>
        </div>

        <!-- SE STATUS PORT FOR FALSE E SERIAL NOT READ FOR DIFERENTE DE NULL -->
        <!-- <div v-if="serverConnectedSerialNotRead && !statusPort" class="flex flex-col rounded-md items-center bg-amber-400 drop-shadow-2xl p-4 w-1/2">
        <h2 class="text-center">Erro de leitura: <span>{{ serverConnectedSerialNotRead }}</span></h2>
    </div> -->


    </div>
</template>

<style scoped>
.text-success {
    color: green;
}

.text-danger {
    color: red;
}
</style>