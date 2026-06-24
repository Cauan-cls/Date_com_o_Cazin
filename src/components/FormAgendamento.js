import React, { useState } from 'react';

function FormAgendamento({ onSubmit }) {
  const [formData, setFormData] = useState({
    data: '',
    hora: '',
    local: '',
    descricao: '',
    hojeTemPergunta: false
  });

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.data || !formData.hora || !formData.local || !formData.descricao) {
      alert('Por favor, preencha todos os campos obrigatórios!');
      return;
    }

    onSubmit(formData);

    setFormData({
      data: '',
      hora: '',
      local: '',
      descricao: '',
      hojeTemPergunta: false
    });
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2 style={{ marginBottom: '30px', color: '#333' }}>Novo Agendamento</h2>

      <div className="form-group">
        <label htmlFor="data">Data do Encontro *</label>
        <input
          type="date"
          id="data"
          name="data"
          value={formData.data}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="hora">Hora do Encontro *</label>
        <input
          type="time"
          id="hora"
          name="hora"
          value={formData.hora}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="local">Local *</label>
        <input
          type="text"
          id="local"
          name="local"
          placeholder="Ex: Restaurante, Cinema, Parque..."
          value={formData.local}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="descricao">Descrição *</label>
        <textarea
          id="descricao"
          name="descricao"
          placeholder="Descreva o encontro..."
          value={formData.descricao}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <div className="checkbox-group">
          <input
            type="checkbox"
            id="hojeTemPergunta"
            name="hojeTemPergunta"
            checked={formData.hojeTemPergunta}
            onChange={handleChange}
          />
          <label htmlFor="hojeTemPergunta" style={{ marginBottom: 0 }}>
            Hoje tem?
          </label>
        </div>
      </div>

      <button type="submit" className="submit-btn">
        ✓ Confirmar Agendamento
      </button>
    </form>
  );
}

export default FormAgendamento;