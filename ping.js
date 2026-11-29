module.exports = {
    name: "ping",

    async execute(message, client) {
        const sent = await message.reply("🏓pong...");

        const latency = sent.createdTimestamp - message.createdTimestamp;
        const apiPing = client.ws.ping;

        await sent.edit(
            `🏓 Pong!\n` +
            `📨 Message Latency: ${latency}ms\n` +
            `🌐 API Latency: ${apiPing}ms`
        );
    }
};