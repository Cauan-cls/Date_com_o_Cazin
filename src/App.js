import React, { useState, useEffect } from 'react';
import FormAgendamento from './components/FormAgendamento';
import ListaAgendamentos from './components/ListaAgendamentos';
import ConfigEmail from './components/ConfigEmail';

function App() {
  const [currentView, setCurrentView] = useState('form');
  const [agendamentos, setAgendamentos] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    carregarAgendamentos();
  }, []);

  const carregarAgendamentos = async () => {
    try {
      const agends = await window.electronAPI.getAgendamentos();
      setAgendamentos(agends);
    } catch (error) {
      console.error('Erro ao carregar agendamentos:', error);
    }
  };

  const handleAddAgendamento = async (novoAgendamento) => {
    try {
      const agendamento = await window.electronAPI.addAgendamento(novoAgendamento);
      setAgendamentos([...agendamentos, agendamento]);
      setMessage({
        type: 'success',
        text: '✓ Agendamento criado com sucesso! Email de confirmação enviado.'
      });
      setTimeout(() => setMessage({ type: '', text: '' }), 5000);
    } catch (error) {
      setMessage({
        type: 'error',
        text: '✗ Erro ao criar agendamento: ' + error.message
      });
      setTimeout(() => setMessage({ type: '', text: '' }), 5000);
    }
  };

  const handleDeleteAgendamento = async (id) => {
    try {
      await window.electronAPI.deleteAgendamento(id);
      setAgendamentos(agendamentos.filter(a => a.id !== id));
      setMessage({
        type: 'success',
        text: '✓ Agendamento deletado com sucesso!'
      });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({
        type: 'error',
        text: '✗ Erro ao deletar agendamento'
      });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const handleSetEmailConfig = async (config) => {
    try {
      await window.electronAPI.setEmailConfig(config);
      setMessage({
        type: 'success',
        text: '✓ Configurações de email atualizadas com sucesso!'
      });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({
        type: 'error',
        text: '✗ Erro ao atualizar configurações'
      });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>📅 Agendador</h1>
          <p>Encontros & Consultas</p>
        </div>
        <div className="nav-buttons">
          <button
            className={`nav-btn ${currentView === 'form' ? 'active' : ''}`}
            onClick={() => setCurrentView('form')}
          >
            Novo Agendamento
          </button>
          <button
            className={`nav-btn ${currentView === 'lista' ? 'active' : ''}`}
            onClick={() => {
              setCurrentView('lista');
              carregarAgendamentos();
            }}
          >
            Ver Agenda
          </button>
          <button
            className={`nav-btn ${currentView === 'config' ? 'active' : ''}`}
            onClick={() => setCurrentView('config')}
          >
            Configurações
          </button>
        </div>
      </aside>

      <main className="main-content">
        {message.text && (
          <div className={`${message.type}-message`}>
            {message.text}
          </div>
        )}

        {currentView === 'form' && (
          <FormAgendamento onSubmit={handleAddAgendamento} />
        )}

        {currentView === 'lista' && (
          <ListaAgendamentos
            agendamentos={agendamentos}
            onDelete={handleDeleteAgendamento}
          />
        )}

        {currentView === 'config' && (
          <ConfigEmail onSubmit={handleSetEmailConfig} />
        )}
      </main>
    </div>
  );
}

export default App;
