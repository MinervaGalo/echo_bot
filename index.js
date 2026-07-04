const { Telegraf } = require('telegraf');

const bot = new Telegraf('8824700309:AAEEA9q2yZbL62V3CJDN65tJOP9M1nL8vjo');

bot.use(async (ctx) => {
    await ctx.reply(JSON.stringify(ctx.update, null, 2));
});

bot.launch().then(() => console.log('Started'));

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));