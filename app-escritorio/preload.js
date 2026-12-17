// Puente entre la app de escritorio y el editor (la página): solo lo justo para las actualizaciones y elegir carpetas de proyecto.
const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("feApp", {
  version: () => ipcRenderer.invoke("feb:version"),
  buscarActualizaciones: () => ipcRenderer.invoke("feb:buscar-actualizaciones"),
  elegirCarpeta: (op) => ipcRenderer.invoke("feb:elegir-carpeta", op),
});
