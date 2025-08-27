const asyncHandler = require("express-async-handler");
const { sendResponse } = require("../utils/response");
const { userDTO } = require("../dto/userDTO");
const { messageDTO } = require("../dto/messageDTO");
const {
  addFriendToUser,
  updateUserName,
  fetchUserMessages,
} = require("../services/userService");
const { isUserOnline } = require("../services/onlineService");

// Add Friend
const addFriend = asyncHandler(async (req, res) => {
  const updatedUser = await addFriendToUser(req.user, req.body.email);
  sendResponse(res, 200, true, "Friend added", { user: userDTO(updatedUser) });
});

// Update Name
const updateName = asyncHandler(async (req, res) => {
  const updatedUser = await updateUserName(req.body.email, req.body.name);
  sendResponse(res, 200, true, "Name updated successfully", {
    updatedName: updatedUser.name,
  });
});

// Fetch Messages
const fetchMessages = asyncHandler(async (req, res) => {
  const { friendEmail } = req.body;
  const messages = await fetchUserMessages(req.user.email, friendEmail);
  const online = await isUserOnline(friendEmail);
  console.log(online);

  sendResponse(res, 200, true, "Messages fetched successfully", {
    messages: messages.map(messageDTO),
    friendOnline: !!online,
  });
});

module.exports = { addFriend, updateName, fetchMessages };
