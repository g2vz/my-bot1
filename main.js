require("dotenv").config();

const { Client, GatewayIntentBits } = require("discord.js");
const pingCommand = require("./ping");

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

// استقبال الكوماندات
client.on("messageCreate", async (message) => {
    if (message.author.bot) return;

    if (message.content.toLowerCase() === `!${pingCommand.name}`) {
        await pingCommand.execute(message, client);
    }
});

// تشغيل البوت
client.login(process.env.DISCORD_TOKEN)
    .catch(error => {
        console.error("❌ Failed to login:", error);
    });