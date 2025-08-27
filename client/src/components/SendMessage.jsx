import { useState } from "react";

export default function SendMessage({ selectedFriend, onSend }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input); // emit socket event via ChatPage
    setInput("");
  };

  return (
    <div className="bg-gradient-to-r from-gray-900 to-gray-800 border-t border-gray-700 p-4 shadow-lg">
      <div className="flex items-center space-x-2 md:px-6">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder={`Message ${selectedFriend.name}...`}
          className="flex-1 bg-gray-800 border border-gray-600 rounded-full py-2 px-4 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 placeholder-gray-400 shadow-inner sm:rounded-xl"
        />
        <button
          onClick={handleSend}
          className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white p-2.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl sm:px-4 sm:rounded-xl"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
