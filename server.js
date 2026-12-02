require("dotenv").config();

const dns = require("dns");

// Fix MongoDB DNS resolution
dns.setServers(["1.1.1.1", "1.0.0.1"]);
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const chat = require("./sockets/chat");
const adminRoutes = require("./routes/admin");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const noteRoutes = require("./routes/notes");
const app = express();
const server = http.createServer(app);

// Middleware
app.use(express.json());

// Database Connection
connectDB();

// Authentication Routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/admin", adminRoutes);
// Home Route
app.get("/", (req, res) => {
    res.send("Secure Connect Server Running");
});

// Socket.IO Setup
const io = new Server(server, {
    cors: {
        origin: "*"
    }
});
chat(io);

// Start Server
server.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});