const express = require("express");
const os = require("os");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static("../frontend"));

// API routes
app.get("/api/total-memory", (req, res) => {
    res.json({ totalMemory: os.totalmem() });
});

app.get("/api/free-memory", (req, res) => {
    res.json({ freeMemory: os.freemem() });
});

app.get("/api/user-info", (req, res) => {
    res.json(os.userInfo());
});

app.get("/api/cpu-arch", (req, res) => {
    res.json({ cpuArchitecture: os.arch() });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});