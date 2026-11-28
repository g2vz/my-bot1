const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// عند تشغيل البوت
client.once("ready", () => {
    console.log(`✅ Bot is online: ${client.user.tag}`);
});

// تجربة استقبال الرسائل
client.on("messageCreate", (message) => {
    // تجاهل رسائل البوتات
    if (message.author.bot) return;

    // أمر التجربة !ping
    if (message.content.toLowerCase() === "!ping") {
        message.reply(`🏓 Pong! | Ping: ${client.ws.ping}ms`);
    }
});

// تشغيل البوت
async function startBot() {
    if (!process.env.DISCORD_TOKEN) {
        console.log("❌ DISCORD_TOKEN is missing!");
        return;
    }

    await client.login(process.env.DISCORD_TOKEN);
}

module.exports = { client, startBot };