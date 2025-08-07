const express = require("express");
const http = require("http");
const WebSocket = require("ws");
const fetch = require("node-fetch");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const TELEGRAM_TOKEN = "8048360931:AAEXkmaCZqRSftuw7OMxeHHzwcgl6JGfJl0";
const TELEGRAM_CHAT_ID = "61690903";

wss.on("connection", function connection(ws) {
  ws.on("message", async function incoming(message) {
    const text = message.toString();
    console.log("Received from browser:", text);

    // Отправляем в Telegram
    const tgUrl = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;
    await fetch(tgUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: `💬 Новое сообщение с сайта:
${text}`
      })
    });

    // Эхо-ответ (можно заменить на AI или логику ответа)
    ws.send("✅ Спасибо за сообщение! Мы скоро ответим.");
  });
});

app.use(express.static("public")); // если понадобится

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log("Server started on port", PORT);
});