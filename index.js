const login = require("facebook-chat-api");
const fs = require("fs");
const express = require("express");
const app = express();

// Render par bot ko zinda rakhne ke liye server
app.get("/", (req, res) => res.send("Bot is Running!"));
app.listen(3000, () => console.log("Server ready on port 3000"));

// Appstate se login karein
const appState = JSON.parse(fs.readFileSync('appstate.json', 'utf8'));

login({appState: appState}, (err, api) => {
    if(err) return console.error(err);
    
    console.log("Bot Login Ho Gaya!");

    api.listenMqtt((err, message) => {
        if(err) return console.error(err);
        if(message.body === "hi") {
            api.sendMessage("Hello! Main Render par chal raha hoon.", message.threadID);
        }
    });
});
