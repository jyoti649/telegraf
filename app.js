//trligraph.js
const { dot } = require("node:test/reporters");
const { Telegraf } = require("dotenv");
dotenv.config();
const bot = new Telegraf("process.env.APIKEY");
bot.start((ctx) => ctx.reply("Hello, I'm jyoti bot!"));
bot.command("kle", (ctx) => {
  ctx.reply("Welcome to KLE Technological University!");
});

bot.command("link", (ctx) => {
  ctx.replyWithHTML(`<a>https://www.kletech.ac.in/</a>`);
});

bot.command("location", (ctx) => {
  ctx.replyWithLocation(12.953847, 77.568167);
});
bot.command("meme", async (ctx) => {
  await ctx.replyWithAnimation(
    "https://media.giphy.com/media/3o6Zt481isNVuQI1l6/giphy.gif"
  );
});
bot.launch();