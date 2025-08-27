const { redisClient } = require("../config/redis");

const ONLINE_USERS_KEY = "online_users";

// ➕ Add user to online set
async function setUserOnline(userId) {
  await redisClient.sAdd(ONLINE_USERS_KEY, userId);
}

// ➖ Remove user from online set
async function setUserOffline(userId) {
  await redisClient.sRem(ONLINE_USERS_KEY, userId);
}

// 📋 Get all online users
async function getOnlineUsers() {
  return await redisClient.sMembers(ONLINE_USERS_KEY);
}

// ✅ Check if specific user is online
async function isUserOnline(userId) {
  return await redisClient.sIsMember(ONLINE_USERS_KEY, userId);
}

module.exports = {
  setUserOnline,
  setUserOffline,
  getOnlineUsers,
  isUserOnline,
};
