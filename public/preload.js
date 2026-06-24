const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getAgendamentos: () => ipcRenderer.invoke('get-agendamentos'),
  addAgendamento: (agendamento) => ipcRenderer.invoke('add-agendamento', agendamento),
  deleteAgendamento: (id) => ipcRenderer.invoke('delete-agendamento', id),
  setEmailConfig: (config) => ipcRenderer.invoke('set-email-config', config)
});
