import { getAvatar, getAvatarGradient } from "../utils/avatarUtils";

const UserCard = ({ name, email }) => {
  return (
    <div className="flex items-center space-x-3">
      <div className="relative">
        <div
          className={`w-12 h-12 rounded-full bg-gradient-to-br ${getAvatarGradient(
            name
          )} flex items-center justify-center text-white font-semibold text-xl`}
        >
          {getAvatar(name)}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-medium truncate text-gray-100">{name}</h3>
        <p className="text-sm text-gray-400 truncate">{email}</p>
      </div>
    </div>
  );
};

export default UserCard;
