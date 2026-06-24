import React from 'react';

function ListaAgendamentos({ agendamentos, onDelete }) {

  const formatarData = (data) => {
    return new Date(data + 'T00:00:00')
      .toLocaleDateString('pt-BR');
  };

  if (agendamentos.length === 0) {
    return (
      <div className="empty-state">
        <h2>📭 Nenhum agendamento</h2>
        <p>Você ainda não tem agendamentos.</p>
      </div>
    );
  }

  const agendamentosOrdenados = [...agendamentos].sort((a, b) => {
    const dataA = new Date(`${a.data}T${a.hora}`);
    const dataB = new Date(`${b.data}T${b.hora}`);
    return dataA - dataB;
  });

  return (
    <div>
      <h2 style={{ marginBottom: '30px', color: '#333' }}>
        Minha Agenda
      </h2>

      <div className="agendamentos-container">
        {agendamentosOrdenados.map(agendamento => (
          <div key={agendamento.id} className="agendamento-card">

            <h3>📍 {agendamento.local}</h3>

            <div className="agendamento-info">
              <span className="agendamento-label">Data</span>
              <span className="agendamento-value">
                {formatarData(agendamento.data)}
              </span>
            </div>

            <div className="agendamento-info">
              <span className="agendamento-label">Hora</span>
              <span className="agendamento-value">
                {agendamento.hora}
              </span>
            </div>

            <div className="agendamento-info">
              <span className="agendamento-label">Descrição</span>
              <span className="agendamento-value">
                {agendamento.descricao}
              </span>
            </div>

            <div>
              <span className="agendamento-label">Hoje tem?</span>
              <span className={`hoje-tem-badge ${agendamento.hojeTemPergunta ? 'sim' : 'nao'}`}>
                {agendamento.hojeTemPergunta ? '✓ Sim' : '✗ Não'}
              </span>
            </div>

            <button
              className="delete-btn"
              onClick={() => {
                if (window.confirm('Tem certeza que deseja deletar este agendamento?')) {
                  onDelete(agendamento.id);
                }
              }}
            >
              🗑️ Deletar
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default ListaAgendamentos;