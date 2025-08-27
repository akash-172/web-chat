import { Menu, LogOut } from "lucide-react";
import { getAvatar, getAvatarGradient } from "../utils/avatarUtils";
import { useAuth } from "../hooks/useAuth";

export default function Header({
  selectedFriend,
  toggleSidebar,
  isFriendOnline,
}) {
  const { logout } = useAuth();

  return (
    <div className="bg-gradient-to-r from-gray-900 to-gray-800 border-b border-gray-700 p-4 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          {selectedFriend ? (
            <>
              <div className="relative">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAvatarGradient(
                    selectedFriend?.name
                  )} flex items-center justify-center text-white font-semibold text-sm`}
                >
                  {getAvatar(selectedFriend?.name)}
                </div>
                {isFriendOnline && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-gray-900 shadow-lg"></div>
                )}
              </div>

              <div>
                <div className="font-semibold text-gray-100 space-x-2">
                  <span className="text-xl">{selectedFriend.name}</span>
                </div>
                <p className="text-sm text-gray-400">{selectedFriend?.email}</p>
              </div>
            </>
          ) : (
            ""
          )}
        </div>

        <div className="flex items-center space-x-2">
          <button
            className="flex items-center px-3 py-2 hover:bg-gray-700 rounded-lg transition-colors text-sm text-gray-300 hover:text-gray-100"
            onClick={logout}
          >
            <LogOut className="w-4 h-4 mr-1" /> Logout
          </button>
        </div>
      </div>
    </div>
  );
}
