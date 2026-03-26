require('dotenv').config();
const token = process.env.BOT_TOKEN;
const TelegramBot = require('node-telegram-bot-api');
const bot = new TelegramBot(token, { polling: true });
const dns = require('dns').promises;
bot.setMyCommands([
    { command: '/start', description: 'Start the bot' },]);

bot.on('message', async (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;
    if(text === '/start') {
        bot.sendMessage(chatId, 'Привет, отправь доменн');
    }

if (text !== '/start') {
    try {
        const result = await dns.resolve4(text);
        bot.sendMessage(chatId, `IP-адреса для ${text}: ${result.join(', ')}`);
    } catch (err) {
        bot.sendMessage(chatId, `Ошибка при получении IP для ${text}: ${err.message}`);
    }
}
}); 

    