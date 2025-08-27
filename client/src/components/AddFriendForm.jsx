import { useState } from "react";
import { Loader, MailPlus } from "lucide-react";
import userApi from "../api/userApi";
import { useAuth } from "../hooks/useAuth";

const AddFriendForm = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { setUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter a valid email address.");
      return;
    }
    setIsSubmitting(true);
    try {
      const { user } = await userApi.addFriend(email);
      setUser(user);
      setEmail("");
      alert(`${email.toLowerCase()} added Successfully !`);
    } catch (error) {
      console.error("❌ Failed to send friend request:", error);
      alert(error?.response?.data?.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 border-t border-gray-800 bg-gradient-to-r from-gray-900 to-gray-800">
      <form onSubmit={handleSubmit} className="flex items-center space-x-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email to add"
          required
          className="flex-1 px-4 py-2.5 rounded-lg border border-gray-600 bg-gray-800 text-slate-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-colors duration-200"
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white py-2.5 px-4 rounded-lg font-medium flex items-center justify-center space-x-2 disabled:bg-emerald-400 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isSubmitting ? (
            <Loader className="animate-spin text-white" />
          ) : (
            <MailPlus className="text-white" />
          )}
        </button>
      </form>
    </div>
  );
};

export default AddFriendForm;
