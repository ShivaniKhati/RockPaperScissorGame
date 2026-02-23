const { app, BrowserWindow } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 600,
    height: 500,
    resizable: false
  });

  win.loadFile("indexGame.html");
}

app.whenReady().then(createWindow);
