import { load } from "@tauri-apps/plugin-store";


const fileNameSerialPorts = 'agroaut-pdv-serialport-configuration.json';

export const storeData = async (port, baud) => {

    const store = await load(fileNameSerialPorts, { autoSave: false });
    //const date = new Date().toLocaleString();

    await store.set('port', { 
        serialPort: port, 
        baudRate: baud 
    });

    // await store.set('userConfig',{
    //     userName: 'Agroaut.',
    //     lastLoginDate: date
    // });

    await store.save();
};

export const getData = async () => {
    const store = await load(fileNameSerialPorts, { autoSave: false });
    const data = await store.get('port');
    return data;
};