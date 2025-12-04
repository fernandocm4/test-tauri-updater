<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import BalanceRead from "./pages/BalanceRead.vue";
import ConfigurePage from "./pages/ConfigurePage.vue";
import { Command } from "@tauri-apps/plugin-shell";

import { SerialPort } from "tauri-plugin-serialplugin-api";

// const command = Command.sidecar('bin/serial_driver');

// const porta = ref(null);

// function configurePort() {
  
//   const port = new SerialPort({
//     path: 'COM7',
//     baudRate: 9600
//   });

//   return port;

// }

// onMounted( async () => {
//   //const output = await command.execute();

//   const ports = await SerialPort.available_ports();
//   console.log("Portas COM disponíveis: ", ports);


//   porta.value = configurePort();

//   console.log(porta.value);
  

//   try {

//     await porta.value.open();
//     await porta.value.startListening();

//     const unsubscribe = await porta.value.listen((data) => {
//       console.log("Dado recebido:", data);
//     });
//   } catch (error) {
//     console.error("A PORTA SELECIONADA NÃO EXISTE. Erro: ", error);
//   }

  

// });

// onUnmounted(async () => {
//   await porta.value.cancelListen();
//   await porta.value.close();
// });



</script>

<template>
  <main class="
    bg-linear-to-b
    from-main-background-start
    via-main-background-middle
    to-main-background-end
    flex
    flex-col
    justify-center
    items-center
    p-8 
    min-h-screen
  ">
    

    <!-- <BalanceRead /> -->
    <ConfigurePage />
  </main>

  
</template>


<style>
:root {
  font-family: Inter, Avenir, Helvetica, Arial, sans-serif;
  font-size: 16px;
  line-height: 24px;
  font-weight: 400;

  color: #0f0f0f;
  background-color: #f6f6f6;

  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  -webkit-text-size-adjust: 100%;
}





a {
  font-weight: 500;
  color: #646cff;
  text-decoration: inherit;
}

a:hover {
  color: #535bf2;
}



button {
  border-radius: 8px;
  border: 1px solid transparent;
  padding: 0.6em 1.2em;
  font-size: 1em;
  font-weight: 500;
  font-family: inherit;
  color: #0f0f0f;
  background-color: #ffffff;
  transition: border-color 0.25s;
  box-shadow: 0 2px 2px rgba(0, 0, 0, 0.2);
}

button {
  cursor: pointer;
}

button:hover {
  border-color: #396cd8;
}
button:active {
  border-color: #396cd8;
  background-color: #e8e8e8;
}


button {
  outline: none;
}



</style>
