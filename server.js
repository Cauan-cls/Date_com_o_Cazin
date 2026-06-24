const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'agendamentos.json');

app.use(bodyParser.json());
app.use(express.static('public'));

// Configuração padrão (será atualizada pelo usuário)
let emailConfig = {
  user: 'seu-email@gmail.com',
  pass: 'sua-senha-app'
};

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

// Enviar email
async function enviarEmail(agendamento) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: emailConfig.user,
      pass: emailConfig.pass
    }
  });

  const mailOptions = {
    from: emailConfig.user,
    to: 'cauanlemos15@gmail.com',
    subject: `Confirmação de Agendamento - ${agendamento.data}`,
    html: `
      <h2>Confirmação de Agendamento</h2>
      <p><strong>Data:</strong> ${new Date(agendamento.data + 'T00:00:00').toLocaleDateString('pt-BR')}</p>
      <p><strong>Hora:</strong> ${agendamento.hora}</p>
      <p><strong>Local:</strong> ${agendamento.local}</p>
      <p><strong>Descrição:</strong> ${agendamento.descricao}</p>
      
      <p><strong>Saliência:</strong> ${agendamento.saliencia ? 'Sim' : 'Não'}</p>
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

// ROTAS
app.get('/api/agendamentos', (req, res) => {
  const agendamentos = loadAgendamentos();
  res.json(agendamentos);
});

app.post('/api/agendamentos', async (req, res) => {
  try {
    const agendamento = {
      id: Date.now(),
      ...req.body,
      criadoEm: new Date().toISOString()
    };

    // Enviar email
    await enviarEmail(agendamento);

    const agendamentos = loadAgendamentos();
    agendamentos.push(agendamento);
    saveAgendamentos(agendamentos);

    res.json({ success: true, agendamento });
  } catch (error) {
    console.error('Erro:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/agendamentos/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    let agendamentos = loadAgendamentos();
    agendamentos = agendamentos.filter(a => a.id !== id);
    saveAgendamentos(agendamentos);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/config', (req, res) => {
  try {
    emailConfig.user = req.body.emailUser;
    emailConfig.pass = req.body.emailPassword;
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(PORT, () => {
  console.log('Servidor rodando em http://localhost:' + PORT);
  console.log('Abra seu navegador e acesse a aplicacao!');
});
