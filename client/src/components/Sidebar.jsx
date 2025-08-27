import { X } from "lucide-react";
import Profile from "./Profile";
import { useAuth } from "../hooks/useAuth";
import AddFriendForm from "./AddFriendForm";
import UserCard from "./UserCard";

export default function Sidebar({
  isSidebarOpen,
  setIsSidebarOpen,
  selectedFriend,
  selectFriend,
}) {
  const { user } = useAuth();

  return (
    <div
      className={`
        w-80 lg:w-96 bg-gradient-to-b from-gray-900 to-gray-950 border-r border-gray-800 shadow-2xl flex flex-col
        fixed lg:relative inset-y-0 left-0 z-50
        transform transition-transform duration-300 ease-in-out
        ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }
      `}
    >
      {/* Mobile Close */}
      <div className="lg:hidden flex justify-end pt-2 pr-2 bg-gray-800">
        <button
          onClick={() => setIsSidebarOpen(false)}
          className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-gray-300" />
        </button>
      </div>

      {/* Sidebar Header */}
      <div className="p-4 border-b border-gray-800 lg:pt-4 pt-0 bg-gray-800">
        <Profile />
        <h1 className="text-xl font-semibold text-gray-100">Messages</h1>
      </div>

      {/* Friends List */}
      <div className="flex-1 overflow-y-auto p-2 bg-gradient-to-b from-gray-950 to-black">
        {user?.friends?.map((friend, index) => (
          <div
            key={index}
            onClick={() => selectFriend(friend)}
            className={`p-3 rounded-lg cursor-pointer mb-1 ${
              selectedFriend?.email === friend.email
                ? "bg-gradient-to-r from-emerald-600 to-emerald-700 shadow-xl border border-emerald-500"
                : "hover:bg-gradient-to-r hover:from-gray-800 hover:to-gray-900 hover:shadow-lg"
            }`}
          >
            <UserCard name={friend.name} email={friend.email} />
          </div>
        ))}
      </div>

      {/* Add Friend */}
      <AddFriendForm />
    </div>
  );
}
