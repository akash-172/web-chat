import { useEffect, useState } from "react";
import { useSocketContext } from "../hooks/useSocket";

const useChat = (activeFriendEmail) => {
  const socket = useSocketContext();
  const [messages, setMessages] = useState([]);
  const [isFriendOnline, setIsFriendOnline] = useState(false);

  useEffect(() => {
    if (!socket) return;

    // Incoming messages
    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    // Confirmation when I send
    socket.on("messageSent", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    // Friend goes online
    socket.on("userOnline", ({ userId }) => {
      if (userId === activeFriendEmail) {
        setIsFriendOnline(true);
      }
    });

    // Friend goes offline
    socket.on("userOffline", ({ userId }) => {
      if (userId === activeFriendEmail) {
        setIsFriendOnline(false);
      }
    });

    return () => {
      socket.off("receiveMessage");
      socket.off("messageSent");
      socket.off("userOnline");
      socket.off("userOffline");
    };
  }, [socket, activeFriendEmail]);

  // Send message
  const sendMessage = (receiverId, content) => {
    if (socket && receiverId && content) {
      socket.emit("sendMessage", { receiverId, content });
    }
  };

  return {
    messages,
    setMessages,
    sendMessage,
    isFriendOnline,
    setIsFriendOnline,
  };
};

export default useChat;
