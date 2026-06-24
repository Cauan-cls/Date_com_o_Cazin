const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'agendamentos.json');

app.use(bodyParser.json());
app.use(express.static('public'));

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

app.listen(PORT, () => {
  console.log('Servidor rodando em http://localhost:' + PORT);
  console.log('Abra seu navegador e acesse a aplicacao!');
});
