const express = require("express");
const path = require("path");
const session = require("express-session");
const cors = require("cors");
const walletRoutes = require("./routes/wallet");
const adminRoutes = require("./routes/admin");
require("dotenv").config();

// Database
require("./db");

// Routes
const authRoutes = require("./routes/auth");
const dashboardRoutes = require("./routes/dashboard");

const app = express();
const PORT = process.env.PORT || 3000;

// ================================
// Middleware
// ================================

app.use(cors({
    origin: true,
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.SESSION_SECRET || "nyota-dev-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    }
}));

// ================================
// Static Files
// ================================

app.use(express.static(path.join(__dirname)));

// ================================
// Routes
// ================================

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        status: "OK",
        message: "Nyota Funds API is running"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/wallet", walletRoutes);
app.use("/api/admin", adminRoutes);

// ================================
// 404 Handler
// ================================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// ================================
// Start Server
// ================================

app.listen(PORT, () => {
    console.log("====================================");
    console.log("🚀 Nyota Funds Server Started");
    console.log(`🌍 http://localhost:${PORT}`);
    console.log("====================================");
});