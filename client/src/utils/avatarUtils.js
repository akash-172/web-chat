export const getAvatarGradient = (name) => {
  const gradients = [
    "from-blue-400 to-blue-600",
    "from-green-400 to-green-600",
    "from-purple-400 to-purple-600",
    "from-pink-400 to-pink-600",
    "from-yellow-400 to-yellow-600",
    "from-red-400 to-red-600",
    "from-indigo-400 to-indigo-600",
    "from-teal-400 to-teal-600",
  ];

  if (!name) return 0;
  const index = name.charCodeAt(0) % gradients.length;
  return gradients[index];
};

export const getAvatar = (name) => {
  if (!name) return "";
  return name.charAt(0).toUpperCase();
};
