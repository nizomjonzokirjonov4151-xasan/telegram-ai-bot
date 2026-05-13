require("dotenv").config();

const TelegramBot = require("node-telegram-bot-api");
const OpenAI = require("openai");

const bot = new TelegramBot(
    process.env.BOT_TOKEN,
    { polling: true }
);

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

console.log("Bot is running...");

/* START */

bot.onText(/\/start/, (msg) => {

    bot.sendMessage(
        msg.chat.id,
        "Hello 👋 I am your AI assistant."
    );

});

/* CHAT */

bot.on("message", async (msg) => {

    const chatId = msg.chat.id;

    const text = msg.text;

    if(text === "/start") return;

    try{

        const completion =
            await client.chat.completions.create({

                model: "gpt-4.1-mini",

                messages: [
                    {
                        role: "system",
                        content:
                        "You are a helpful AI support assistant."
                    },
                    {
                        role: "user",
                        content: text
                    }
                ]

            });

        const reply =
            completion.choices[0].message.content;

        bot.sendMessage(chatId, reply);

    }catch(error){

        console.log(error);

        bot.sendMessage(
            chatId,
            "Something went wrong 😔"
        );

    }

});