const venom = require('venom-bot');
const fs = require('fs');

let sessions = {}; // Armazena sessões temporárias dos clientes

venom.create().then((client) => start(client));

function start(client) {
  client.onMessage(async (message) => {
    const user = message.from;
    if (!sessions[user]) {
      sessions[user] = { step: 0 };
      await client.sendText(user,
        `Olá tudo bem? Eu sou a Mia... [mensagem inicial]\n\n[info urgência]`);
      sessions[user].step = 1;
      return;
    }

    // Fluxo conforme step
    switch (sessions[user].step) {
      case 1:
        sessions[user].nome = message.body;
        await client.sendText(user,
          `Seja muito bem vindo(a) a Tutá Info, ${sessions[user].nome}... [opções]\n\n[info urgência]`);
        sessions[user].step = 2;
        break;
      case 2:
        if (!['1','2','3','4'].includes(message.body.trim())) {
          await client.sendText(user,"Opção inválida...");
          return;
        }
        sessions[user].opcao = message.body.trim();
        // Continue conforme cada opção...
        // Exemplo para opção 1:
        if (sessions[user].opcao === '1') {
          await client.sendText(user,
            `Beleza! Me fala agora qual será a principal utilização... [opções]\n\n[info urgência]`);
          sessions[user].step = 3;
        }
        // ...demais opções conforme fluxo acima...
        break;
      // Continue os cases conforme o fluxo detalhado acima...
      // Salve as conversas no final para gerar relatório mensal!
    }
  });
}