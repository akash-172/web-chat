import { MessageCircle } from "lucide-react";
import { getFormattedTime } from "../utils/dateTimeUtils";
import { useEffect, useRef } from "react";

export default function ChatArea({ selectedFriend, messages }) {
  const friendId = selectedFriend?.email;
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (!messages.length) {
    return (
      <div className="flex-1 bg-slate-900 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Start a conversation</h3>
          <p className="text-slate-400 max-w-md">
            Send a message to {selectedFriend.name} to get started.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 bg-gradient-to-br from-black to-gray-950 p-2 md:p-6 overflow-y-auto space-y-1">
      {messages.map((msg, index) => (
        <div
          key={index}
          className={`leading-tight relative max-w-xs lg:max-w-md px-4 py-1 rounded-lg ${
            msg.sender === friendId
              ? "bg-gradient-to-r from-gray-800 to-gray-900 text-gray-100 border border-gray-700 self-start rounded-tl-none"
              : "bg-gradient-to-r from-emerald-700 to-emerald-800 text-white self-end rounded-br-none"
          }`}
        >
          <span>{msg.content} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
          <span
            className={`absolute bottom-0.5 right-1.5 ml-2 text-xs ${
              msg.sender === friendId ? "text-emerald-100" : "text-gray-400"
            }`}
          >
            {getFormattedTime(msg.createdAt)}
          </span>
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
}
