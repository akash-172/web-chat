import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { SocketContext } from "../context/SocketContext";

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    // Connect socket with cookie-based auth
    const newSocket = io(import.meta.env.VITE_API_URL, {
      withCredentials: true, //  needed to send cookies
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  return (
    <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
  );
};
