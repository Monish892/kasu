import { contextBridge } from 'electron';

contextBridge.exposeInMainWorld('electron', {
  app: {
    name: 'G Pay Simulator',
    version: '1.0.0',
  },
});
