const webpush = require('web-push');

// Chaves VAPID geradas com Node.js
const vapidKeys = {
  publicKey: 'BOgkmvTQlhcJhB7bCEXj7fzqn8qfnsX32hevGKJa1hELuRntjrxymRMGgO4GO6JPQm94Zg-iSeFw06jb0vwn2HM',
  privateKey: 'YlQfT-D0DZdHwH0yA8ltKf0kUdwnbUurfEWKZankCCc'
};

webpush.setVapidDetails(
  'mailto:seu-email@dominio.com',
  vapidKeys.publicKey,
  vapidKeys.privateKey
);

exports.handler = async (event, context) => {
  // Garante que a requisição é do tipo POST
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: 'Método não permitido.' })
    };
  }

  try {
    // Analisa o corpo da requisição
    const { subscription, title, body } = JSON.parse(event.body);

    const payload = JSON.stringify({ title, body });

    // Envia a notificação
    await webpush.sendNotification(subscription, payload);

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Notificação enviada com sucesso!' })
    };

  } catch (error) {
    console.error('Erro ao enviar notificação:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: `Erro ao enviar notificação: ${error.message}` })
    };
  }
};