import { Settings } from "lucide-react";
import { useState, useEffect } from "react";
import { getAvatar, getAvatarGradient } from "../utils/avatarUtils";
import { useAuth } from "../hooks/useAuth";
import userApi from "../api/userApi";

const Profile = () => {
  const { user } = useAuth();
  const [isEditingName, setIsEditingName] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState({ name: "", email: "" });
  const [tempName, setTempName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setCurrentUser({ name: user.name, email: user.email });
      setTempName(user.name);
    }
  }, [user]);

  if (!user) {
    return <div>Loading profile...</div>;
  }

  const handleNameUpdate = async () => {
    if (!tempName.trim()) {
      setError("Name cannot be empty");
      return;
    }
    setError("");
    try {
      setIsLoading(true);
      const data = await userApi.updateName(user.email, tempName);
      if (data.success) {
        setCurrentUser((prev) => ({ ...prev, name: data.updatedName }));
      } else {
        setError("Update failed");
      }
    } catch (err) {
      console.log("Error updating name: ", err);
      setError("Something went wrong");
    } finally {
      setIsLoading(false);
      setIsEditingName(false);
    }
  };

  const handleCancelEdit = () => {
    setTempName(currentUser.name);
    setIsEditingName(false);
    setError("");
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-3 mb-4 border border-gray-700 shadow-lg">
      <div className="flex items-center space-x-3 mb-3">
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAvatarGradient(
            currentUser.name
          )} flex items-center justify-center text-white font-semibold text-sm`}
        >
          {getAvatar(currentUser.name)}
        </div>
        <div className="flex-1 min-w-0">
          {isEditingName ? (
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-2 py-1 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          ) : (
            <h3 className="font-medium text-sm truncate">{currentUser.name}</h3>
          )}
          <p className="text-xs text-slate-400 truncate">{currentUser.email}</p>
          {error && <p className="text-xs text-red-500">{error}</p>}
        </div>
      </div>

      {isEditingName ? (
        <div className="flex space-x-2">
          <button
            disabled={isLoading}
            onClick={handleNameUpdate}
            className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white py-2 px-3 rounded-lg text-xs font-medium transition-all duration-200 shadow-md hover:cursor-pointer"
          >
            {isLoading ? "Saving..." : "Save"}
          </button>
          <button
            disabled={isLoading}
            onClick={handleCancelEdit}
            className="flex-1 bg-gray-700 hover:bg-gray-600 text-gray-200 py-2 px-3 rounded-lg text-xs font-medium transition-all duration-200 shadow-md"
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          onClick={() => setIsEditingName(true)}
          className="w-full bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-gray-200 py-1.5 px-3 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center space-x-1 shadow-md"
        >
          <Settings className="w-3 h-3 mr-1  text-gray-300" /> Update Name
        </button>
      )}
    </div>
  );
};

export default Profile;
