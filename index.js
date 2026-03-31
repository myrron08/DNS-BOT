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
     let cname = 'нет';
     let mx = 'нет';
     let ns = 'нет';
     let txt = 'нет';
    try {
        const a = await dns.resolve4(text);

        try {
            const txtData = await dns.resolveTxt(text);
            txt = txtData.map(t => t.join('')).join(', ');    
         } catch (e) {
            txt = 'нет';
        }

         try {
            const nsData = await dns.resolveNs(text);
            ns = nsData.join(', ');
         } catch (e) {    ns = 'нет';
         }

           try {
            const mxData = await dns.resolveMx(text);
            mx = mxData.map(m => m.exchange).join(', ');    
           } catch (e) {
            mx = 'нет';
           }

         try { 
         const result = await dns.resolveCname(text);
        cname = result.join (', ');
         } catch (e) {
            cname = 'нет';
         }
   
        bot.sendMessage(chatId, `
Домен: ${text}

A (IP):
${a.join(', ')}

MX:
${mx}


NS:
${ns}

TXT:
${txt}

CNAME: ${cname}
        `); 
    } catch (err) {
        bot.sendMessage(chatId, `Ошибка: ${err.message}`);
    }
}
}); 

    