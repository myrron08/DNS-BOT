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
        const mx = await dns.resolveMx(text);
        const ns = await dns.resolveNs(text);
         const txt = await dns.resolveTxt(text);


   
        bot.sendMessage(chatId, `
Домен: ${text}

A (IP):
${result.join(', ')}

MX:
${mx.map(m => m.exchange).join(', ')}

//В MX записях приходит массив объектов, поэтому я использую map,
//  чтобы извлечь поле exchange и получить массив строк, 
// после чего применяю join для форматирования вывода.

NS:
${ns.join(', ')}

TXT:
${txt.map(t => t.join('')).join(', ')}
        `);
    } catch (err) {
        bot.sendMessage(chatId, `Ошибка: ${err.message}`);
    }
}
}); 

    