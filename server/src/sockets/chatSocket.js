const jwt = require("jsonwebtoken");
const Message = require("../models/Message");
const { setUserOnline, setUserOffline } = require("../services/onlineService");
const { messageDTO } = require("../dto/messageDTO");

const chatSocket = (io) => {
  io.on("connection", async (socket) => {
    console.log("⚡ New client connected:", socket.id);

    // Extract token from cookies
    const token = socket.handshake.headers.cookie
      ?.split("; ")
      .find((c) => c.startsWith("token="))
      ?.split("=")[1];

    if (!token) return socket.disconnect();

    let userId;
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      userId = decoded.email;
      socket.userId = userId;
      socket.join(userId);

      console.log(`✅ User ${userId} connected and joined room ${userId}`);

      // Mark user online in Redis
      await setUserOnline(userId);
      io.emit("userOnline", { userId });
    } catch (err) {
      console.error("Socket authentication failed:", err.message);
      return socket.disconnect();
    }

    // Handle messages
    socket.on("sendMessage", async ({ receiverId, content }) => {
      try {
        if (!receiverId || !content) return;

        const message = await Message.create({
          sender: userId,
          receiver: receiverId,
          content,
        });

        io.to(receiverId).emit("receiveMessage", messageDTO(message));
        io.to(userId).emit("messageSent", messageDTO(message));
      } catch (err) {
        console.error("Error sending message:", err.message);
      }
    });

    // Handle disconnect
    socket.on("disconnect", async () => {
      console.log(`❌ User disconnected: ${socket.userId || socket.id}`);
      if (socket.userId) {
        await setUserOffline(socket.userId);
        io.emit("userOffline", { userId: socket.userId });
      }
    });
  });
};

module.exports = chatSocket;
