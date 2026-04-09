import { app, BrowserWindow, Menu, Tray, nativeImage, shell } from "electron";
import path from "path";

let tray: Tray | null = null;
let windowRef: BrowserWindow | null = null;

const WINDOW_WIDTH = 440;
const WINDOW_HEIGHT = 720;

function createTrayIcon() {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
      <rect x="1.5" y="1.5" width="17" height="17" rx="5" fill="#0B1017" stroke="#00D4FF" stroke-width="1.5"/>
      <path d="M10 4.5L14.6 7.1V12.9L10 15.5L5.4 12.9V7.1L10 4.5Z" fill="#00D4FF"/>
      <path d="M10 7.1L12.2 8.35V11.65L10 12.9L7.8 11.65V8.35L10 7.1Z" fill="#081018"/>
    </svg>
  `.trim();
  return nativeImage.createFromDataURL(`data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`);
}

function getRendererEntrypoint() {
  const rendererUrl = process.env.ELECTRON_RENDERER_URL;

  if (rendererUrl) {
    return {
      kind: "url" as const,
      value: rendererUrl,
    };
  }

  return {
    kind: "file" as const,
    value: path.join(__dirname, "..", "dist-renderer", "index.html"),
  };
}

async function createWindow() {
  windowRef = new BrowserWindow({
    width: WINDOW_WIDTH,
    height: WINDOW_HEIGHT,
    show: false,
    frame: false,
    resizable: false,
    fullscreenable: false,
    maximizable: false,
    minimizable: false,
    transparent: false,
    title: "The Agency",
    backgroundColor: "#080A0E",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  windowRef.on("blur", () => {
    windowRef?.hide();
  });

  const entrypoint = getRendererEntrypoint();

  if (entrypoint.kind === "url") {
    await windowRef.loadURL(entrypoint.value);
  } else {
    await windowRef.loadFile(entrypoint.value);
  }
}

function toggleWindow() {
  if (!tray || !windowRef) {
    return;
  }

  if (windowRef.isVisible()) {
    windowRef.hide();
    return;
  }

  const trayBounds = tray.getBounds();
  const windowBounds = windowRef.getBounds();
  const x = Math.round(trayBounds.x + trayBounds.width / 2 - windowBounds.width / 2);
  const y = Math.round(trayBounds.y + trayBounds.height + 8);

  windowRef.setPosition(x, y, false);
  windowRef.show();
  windowRef.focus();
}

function createTray() {
  tray = new Tray(createTrayIcon());
  tray.setToolTip("The Agency");
  tray.on("click", toggleWindow);
  tray.on("right-click", () => {
    const contextMenu = Menu.buildFromTemplate([
      {
        label: "Show The Agency",
        click: () => {
          if (!windowRef?.isVisible()) {
            toggleWindow();
          }
        },
      },
      {
        label: "Visit Website",
        click: () => {
          void shell.openExternal("https://theagency.replit.app");
        },
      },
      { type: "separator" },
      {
        label: "Quit",
        click: () => {
          app.quit();
        },
      },
    ]);

    tray?.popUpContextMenu(contextMenu);
  });
}

app.whenReady().then(async () => {
  if (app.dock) {
    app.dock.hide();
  }

  await createWindow();
  createTray();
});

app.on("window-all-closed", (event) => {
  event.preventDefault();
});

app.on("before-quit", () => {
  windowRef?.removeAllListeners("blur");
});
