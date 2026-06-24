<<<<<<< HEAD
# 📅 Agendador de Encontros

Uma aplicação desktop simples e elegante para agendar encontros, consultas e reuniões com confirmação automática por email.

## ✨ Funcionalidades

- 📝 Formulário intuitivo para criar agendamentos
- 📅 Captura de data e hora
- 📍 Local do encontro
- 📋 Descrição detalhada
- ⏱️ Duração do encontro
- ❓ Pergunta "Hoje tem?" (sim/não)
- 📊 Painel para visualizar todos os agendamentos
- 📧 Envio automático de email de confirmação
- 💾 Armazenamento local dos dados
- ⚙️ Configurações de email

## 🚀 Como Usar

### 1. Instalação

Abra o terminal no diretório do projeto e execute:

```bash
npm install
```

### 2. Configurar Email

Antes de usar a aplicação:

1. Abra a aplicação
2. Vá para a aba **Configurações**
3. Siga as instruções para gerar uma senha de app no Gmail
4. Cole suas credenciais

> ⚠️ **Importante**: Você precisa usar uma **senha de app** do Gmail, não sua senha normal.
> [Saiba como gerar uma senha de app](https://support.google.com/accounts/answer/185833)

### 3. Criar Agendamento

1. Clique em **Novo Agendamento**
2. Preencha todos os campos:
   - Data do encontro
   - Hora
   - Local
   - O que fazer (descrição)
   - Duração em minutos
   - Responda se "Hoje tem?" (sim/não)
3. Clique em **Confirmar Agendamento**

Um email será enviado automaticamente para `cauanlemos15@gmail.com` com todas as informações.

### 4. Visualizar Agendamentos

1. Clique em **Ver Agenda**
2. Todos os seus agendamentos aparecem em cards
3. Os agendamentos são ordenados por data
4. Você pode deletar um agendamento se necessário

## 🛠️ Desenvolvimento

### Iniciar em Modo Desenvolvimento

```bash
npm run electron-start
```

Este comando inicia:
- React development server (porta 3000)
- Electron app conectado ao servidor

### Fazer Build da Aplicação

```bash
npm run electron-build
```

A aplicação compilada será gerada na pasta `dist/`.

## 📁 Estrutura do Projeto

```
Date/
├── public/
│   ├── index.html          # HTML principal
│   ├── electron.js         # Main process do Electron
│   └── preload.js          # Bridge entre React e Electron
├── src/
│   ├── App.js              # Componente principal React
│   ├── index.js            # Entry point React
│   ├── index.css           # Estilos globais
│   └── components/
│       ├── FormAgendamento.js     # Formulário
│       ├── ListaAgendamentos.js   # Painel de visualização
│       └── ConfigEmail.js         # Configuração de email
├── package.json            # Dependências e scripts
└── README.md              # Este arquivo
```

## 📧 Como Funciona o Email

1. Quando você cria um agendamento, a aplicação envia um email para `cauanlemos15@gmail.com`
2. O email contém todas as informações do agendamento
3. O email é enviado automaticamente pela sua conta Gmail
4. As credenciais ficam armazenadas apenas localmente na sua máquina

## 📂 Armazenamento de Dados

Os agendamentos são salvos em:
- **Windows**: `C:\Users\[seu-usuário]\AppData\Roaming\agendador-encontros\agendamentos.json`
- **macOS**: `~/Library/Application Support/agendador-encontros/agendamentos.json`
- **Linux**: `~/.config/agendador-encontros/agendamentos.json`

## 🔒 Segurança

- As credenciais de email são armazenadas localmente
- Não são enviadas para nenhum servidor externo
- Use a **senha de app** do Gmail, nunca sua senha normal
- Você pode recuperar a senha de app a qualquer momento

## ⚙️ Requisitos

- Node.js 14+
- npm ou yarn
- Conta Gmail (para envio de emails)

## 🐛 Solução de Problemas

### Email não está sendo enviado

1. Verifique se você gerou uma **senha de app** corretamente
2. Verifique as configurações na aba **Configurações**
3. Certifique-se de que a verificação em 2 etapas está ativada no Gmail

### A aplicação não inicia

1. Delete a pasta `node_modules`
2. Execute `npm install` novamente
3. Tente `npm run electron-start`

### Agendamentos desapareceram

Os agendamentos são salvos em arquivo JSON no diretório de dados da aplicação. Se você deletou este diretório, os dados serão perdidos.

## 📝 Licença

Este projeto é de uso pessoal.

## 👨‍💻 Autor

Desenvolvido com ❤️ para facilitar o agendamento de encontros.

---

Aproveite! 🎉
=======
# Date_com_o_Cazin
Apenas para pessoas que tem interesse kkkkkk.
>>>>>>> 9a86d75636127a332291fe4ad8e7f9f0f63be9c1
