const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const isDev = require('electron-is-dev');
const nodemailer = require('nodemailer');
const fs = require('fs');

let mainWindow;
const DATA_FILE = path.join(app.getPath('userData'), 'agendamentos.json');

// Criar transporter para email
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'seu-email@gmail.com', // Será configurado pelo usuário
    pass: 'sua-senha-app' // Será configurado pelo usuário
  }
});

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  const startUrl = isDev
    ? 'http://localhost:3000'
    : `file://${path.join(__dirname, '../build/index.html')}`;

  mainWindow.loadURL(startUrl);

  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.on('ready', createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// Funções auxiliares
function loadAgendamentos() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    }
  } catch (error) {
    console.error('Erro ao carregar agendamentos:', error);
  }
  return [];
}

function saveAgendamentos(agendamentos) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(agendamentos, null, 2));
  } catch (error) {
    console.error('Erro ao salvar agendamentos:', error);
  }
}

// IPC Handlers
ipcMain.handle('get-agendamentos', async () => {
  return loadAgendamentos();
});

ipcMain.handle('add-agendamento', async (event, agendamento) => {
  const agendamentos = loadAgendamentos();
  const novoAgendamento = {
    id: Date.now(),
    ...agendamento,
    criadoEm: new Date().toISOString()
  };
  agendamentos.push(novoAgendamento);
  saveAgendamentos(agendamentos);

  // Enviar email
  try {
    await enviarEmail(novoAgendamento);
  } catch (error) {
    console.error('Erro ao enviar email:', error);
    throw new Error('Falha ao enviar email de confirmação');
  }

  return novoAgendamento;
});

ipcMain.handle('delete-agendamento', async (event, id) => {
  let agendamentos = loadAgendamentos();
  agendamentos = agendamentos.filter(a => a.id !== id);
  saveAgendamentos(agendamentos);
  return true;
});

// Função para enviar email
async function enviarEmail(agendamento) {
  const mailOptions = {
    from: process.env.EMAIL_USER || 'seu-email@gmail.com',
    to: 'cauanlemos15@gmail.com',
    subject: `Confirmação de Agendamento - ${agendamento.data}`,
    html: `
      <h2>Confirmação de Agendamento</h2>
      <p><strong>Data:</strong> ${agendamento.data}</p>
      <p><strong>Hora:</strong> ${agendamento.hora}</p>
      <p><strong>Local:</strong> ${agendamento.local}</p>
      <p><strong>Descrição:</strong> ${agendamento.descricao}</p>
      <p><strong>Duração:</strong> ${agendamento.duracao} minutos</p>
      <p><strong>Hoje tem?:</strong> ${agendamento.hojeTemPergunta ? 'Sim' : 'Não'}</p>
      <hr>
      <p>Agendamento realizado em: ${new Date(agendamento.criadoEm).toLocaleString('pt-BR')}</p>
    `
  };

  return new Promise((resolve, reject) => {
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        reject(error);
      } else {
        resolve(info);
      }
    });
  });
}

// Atualizar configurações de email
ipcMain.handle('set-email-config', async (event, config) => {
  process.env.EMAIL_USER = config.emailUser;
  // Reconfigurar transporter com novas credenciais
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: config.emailUser,
      pass: config.emailPassword
    }
  });
  return true;
});
