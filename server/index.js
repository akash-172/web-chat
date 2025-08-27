// server.js
require("dotenv").config();
const express = require("express");
const http = require("http");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const cors = require("cors");
const { Server } = require("socket.io");

const connectDB = require("./src/config/db");
const { connectRedis, redisClient } = require("./src/config/redis");
const chatSocket = require("./src/sockets/chatSocket");

const startServer = async () => {
  try {
    // Connect to MongoDB + Redis
    await connectDB();
    await connectRedis();

    const app = express();

    // Middleware
    app.use(express.json());
    app.use(cookieParser());
    app.use(helmet());

    const allowedOrigins = [process.env.CLIENT_URL, "http://localhost:5173"];

    app.use(
      cors({
        origin: allowedOrigins,
        credentials: true,
      })
    );

    // Routes
    app.use("/api/auth", require("./src/routes/authRoutes"));
    app.use("/api/user", require("./src/routes/userRoutes"));

    app.get("/", (req, res) =>
      res.json({ status: "ok", message: "Chat API running" })
    );

    // 404 Middleware
    app.use((req, res, next) => {
      res.status(404);
      next(new Error(`Not Found - ${req.originalUrl}`));
    });

    // Error handler
    app.use((err, req, res, next) => {
      console.error(err.stack);

      const statusCode =
        err.statusCode || (res.statusCode === 200 ? 500 : res.statusCode);

      res.status(statusCode).json({
        success: false, // 👈 added for consistency
        message: err.message || "Internal Server Error",
        stack: process.env.NODE_ENV === "production" ? null : err.stack,
      });
    });

    // HTTP + Socket.IO
    const server = http.createServer(app);
    const io = new Server(server, {
      cors: {
        origin: process.env.CLIENT_URL,
        credentials: true,
      },
    });

    chatSocket(io);

    const PORT = process.env.PORT || 5000;

    server.listen(PORT, () =>
      console.log(
        `🚀 Server running on port ${PORT} in ${process.env.NODE_ENV} mode`
      )
    );

    // Graceful shutdown
    const shutdown = async () => {
      console.log("\n⏳ Shutting down server...");
      server.close(() => console.log("✅ HTTP server closed"));
      await redisClient.quit();
      process.exit(0);
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

// Run server
startServer();
