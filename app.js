const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const name = "codeTest"

app.get("/", (req, res) => {
    const message = `Welcome to Shopeasy from ${name}!`;
    res.send(message);
})

const server = app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`);
})

module.exports = { app, server, name }
