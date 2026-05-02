const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

// store last 50 messages (temporary memory)
let messages = [];

app.post("/chat", (req, res) => {
    const { username, message } = req.body;

    messages.push({
        username,
        message,
        time: Date.now()
    });

    if (messages.length > 50) messages.shift();

    res.sendStatus(200);
});

app.get("/chat", (req, res) => {
    res.json(messages);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
