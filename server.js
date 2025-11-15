//  server.js
//  Load environment variables from .env file require(`dotenv`).config();
const express = require(`express`);
const app = express();
// Use the PORT from .env, or default to 3000
const  PORT = process.env.PORT || 3000;
// 1. Add JSON parsing middleware (Requirement:Add JSON parsing)
app.use(express.json());
// Serve static HTML files from the curent directory (where index.html is)
app.use(express.static(__dirname));
// 7. Add a custom middleware to log requests (Bonus)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}]${req.method} ${req.url}`);
    next();
});
// 2. Requirement: GET / -> "MY Week 2 API!"
app.get(`/`, (req, res) => {
    res.send("My Week 2 API!");
});
// 3. Requirement: POST /user -> accepts {name, email}; respond "Hello, [name]!"

// Includes error handling (400 for missing data)
app.post(`/user`, (req, res) => {
    const { name, email } = req.body;
    // Error handling: 400 for missing data
    if (!name || !email) {
        return res.status(400).json({
            error: "Missing required fields: `name` and `email` are required."            
        });
    }
    // Success response
    res.json({
        message: `Hello, ${name}!`
    });
});
// 4. Requirement: GET /user/:id -> "User [id] profile".
app.get(`/user/:id`, (req, res) => {
    const userid = req.params.id;
    res.json({
        profile: `User ${userid} profile`
    });
});
// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});