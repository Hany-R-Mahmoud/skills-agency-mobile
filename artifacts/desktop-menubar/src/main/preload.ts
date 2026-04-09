import { clipboard, contextBridge, shell } from "electron";

contextBridge.exposeInMainWorld("agencyDesktop", {
  openExternal: (url: string) => shell.openExternal(url),
  copyText: (value: string) => clipboard.writeText(value),
});
