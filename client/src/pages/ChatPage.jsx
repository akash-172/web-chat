import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ChatArea from "../components/ChatArea";
import SendMessage from "../components/SendMessage";
import useChat from "../hooks/useChat";
import userApi from "../api/userApi";

export default function ChatPage() {
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const {
    messages,
    setMessages,
    sendMessage,
    setIsFriendOnline,
    isFriendOnline,
  } = useChat(selectedFriend?.email);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const selectFriend = async (friend) => {
    const data = await userApi.fetchMessages(friend.email);
    setSelectedFriend(friend);
    setIsFriendOnline(data.friendOnline);
    setMessages(data.messages);
    setIsSidebarOpen(false);
  };

  // Filter messages for the selected friend
  const chatMessages = selectedFriend
    ? messages.filter(
        (msg) =>
          msg.sender === selectedFriend.email ||
          msg.receiver === selectedFriend.email
      )
    : [];

  return (
    <div className="h-screen bg-gray-950 text-gray-100 flex">
      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        selectedFriend={selectedFriend}
        selectFriend={selectFriend}
      />

      {/* Main */}
      <div className="flex-1 flex flex-col">
        <Header
          selectedFriend={selectedFriend}
          toggleSidebar={toggleSidebar}
          isFriendOnline={isFriendOnline}
        />
        {selectedFriend ? (
          <>
            <ChatArea messages={chatMessages} selectedFriend={selectedFriend} />
            <SendMessage
              selectedFriend={selectedFriend}
              onSend={(content) => sendMessage(selectedFriend.email, content)}
            />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-gray-400">Select a friend to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
}
