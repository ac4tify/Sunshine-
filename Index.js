const { Client, GatewayIntentBits } = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.on('ready', () => {
  console.log(`✅ Botul este online ca ${client.user.tag}`);
});

client.on('messageCreate', (message) => {
  if (message.content === '!verifica') {
    message.reply('🔒 Te-ai verificat cu succes!');
  }
});

client.login(process.env.TOKEN);
