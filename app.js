const express = require("express");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Custom logging middleware (Bonus)
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// GET /
app.get("/", (req, res) => {
    res.send("<h1>My Week 2 API!</h1>");
});

// POST /user
app.post("/user", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required."
        });
    }

    res.json({
        message: `Hello, ${name}!`
    });
});

// GET /user/:id
app.get("/user/:id", (req, res) => {
    const id = req.params.id;

    res.send(`User ${id} profile`);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});