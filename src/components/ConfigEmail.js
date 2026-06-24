import React, { useState } from 'react';

function ConfigEmail({ onSubmit }) {
  const [config, setConfig] = useState({
    emailUser: 'seu-email@gmail.com',
    emailPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setConfig(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!config.emailUser || !config.emailPassword) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    onSubmit(config);
  };

  return (
    <form className="email-config" onSubmit={handleSubmit}>
      <h2>⚙️ Configuração de Email</h2>

      <div className="config-note">
        <strong>⚠️ Importante:</strong> Para usar o Gmail, você precisa gerar uma{' '}
        <a href="https://support.google.com/accounts/answer/185833" target="_blank" rel="noopener noreferrer">
          senha de app
        </a>
        . Não use sua senha do Gmail normal.
      </div>

      <div className="form-group">
        <label htmlFor="emailUser">Seu Email (Gmail) *</label>
        <input
          type="email"
          id="emailUser"
          name="emailUser"
          placeholder="seu-email@gmail.com"
          value={config.emailUser}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="emailPassword">Senha de App do Gmail *</label>
        <input
          type="password"
          id="emailPassword"
          name="emailPassword"
          placeholder="Cole aqui sua senha de app"
          value={config.emailPassword}
          onChange={handleChange}
          required
        />
      </div>

      <div className="config-note">
        ℹ️ Essas credenciais são usadas apenas para enviar os emails de confirmação de agendamento.
        Elas não são compartilhadas e ficam armazenadas localmente na sua máquina.
      </div>

      <button type="submit" className="submit-btn">
        ✓ Salvar Configurações
      </button>

      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '6px' }}>
        <h3 style={{ fontSize: '14px', marginBottom: '10px', color: '#333' }}>Como gerar uma senha de app:</h3>
        <ol style={{ fontSize: '13px', lineHeight: '1.8', color: '#666', paddingLeft: '20px' }}>
          <li>Acesse sua conta Google: <a href="https://myaccount.google.com" target="_blank" rel="noopener noreferrer">myaccount.google.com</a></li>
          <li>Vá para "Segurança" no menu lateral</li>
          <li>Ative a "Verificação em 2 etapas" (se ainda não estiver ativada)</li>
          <li>Procure por "Senhas de app" e selecione Gmail</li>
          <li>Copie a senha gerada e cole aqui</li>
        </ol>
      </div>
    </form>
  );
}

export default ConfigEmail;
