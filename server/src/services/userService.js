const User = require("../models/User");
const Message = require("../models/Message");
const { normalizeEmail } = require("../utils/validators");

// Add Friend
const addFriendToUser = async (user, friendEmail) => {
  const email = normalizeEmail(friendEmail);

  if (user.email === email) {
    const err = new Error("You cannot add yourself as a friend");
    err.statusCode = 400;
    throw err;
  }

  if (user.friends.some((friend) => friend.email === email)) {
    const err = new Error("Already a friend");
    err.statusCode = 400;
    throw err;
  }

  const friendToAdd = await User.findOne({ email }).select("_id").lean();
  if (!friendToAdd) {
    const err = new Error("User not found");
    err.statusCode = 404;
    throw err;
  }

  const updatedUser = await User.findByIdAndUpdate(
    user._id,
    { $addToSet: { friends: friendToAdd._id } },
    { new: true, runValidators: true }
  )
    .select("name email friends")
    .populate("friends", "name email");

  return updatedUser;
};

// Update Name
const updateUserName = async (email, name) => {
  if (!name || name.trim().length < 2) {
    const err = new Error("Invalid name");
    err.statusCode = 400;
    throw err;
  }

  const user = await User.findOne({ email });
  if (!user) {
    const err = new Error("User not found");
    err.statusCode = 404;
    throw err;
  }

  user.name = name.trim();
  await user.save();

  return user;
};

// Fetch Messages
const fetchUserMessages = async (userEmail, friendEmail) => {
  if (
    !friendEmail ||
    typeof friendEmail !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(friendEmail)
  ) {
    const err = new Error("Invalid Email");
    err.statusCode = 400;
    throw err;
  }

  const normalizedUserEmail = normalizeEmail(userEmail);
  const normalizedFriendEmail = normalizeEmail(friendEmail);

  return Message.find({
    $or: [
      { sender: normalizedUserEmail, receiver: normalizedFriendEmail },
      { sender: normalizedFriendEmail, receiver: normalizedUserEmail },
    ],
  })
    .sort({ createdAt: 1 })
    .limit(50)
    .select("sender receiver content createdAt")
    .lean();
};

module.exports = { addFriendToUser, updateUserName, fetchUserMessages };
