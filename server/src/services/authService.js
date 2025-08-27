// services/authService.js
const User = require("../models/User");
const { generateToken, setTokenCookie } = require("./authTokenService");
const { normalizeEmail } = require("../utils/validators");

const loginUser = async (email, password) => {
  const normalizedEmail = normalizeEmail(email);
  const user = await User.findOne({ email: normalizedEmail }).populate(
    "friends",
    "name email"
  );
  if (!user || !(await user.matchPassword(password))) {
    const err = new Error("Invalid Password or Email");
    err.statusCode = 401;
    throw err;
  }
  return user;
};

const registerUser = async (name, email, password) => {
  const normalizedEmail = normalizeEmail(email);
  const existingUser = await User.findOne({ email: normalizedEmail })
    .populate("friends", "name email")
    .lean();
  if (existingUser) {
    const err = new Error("User with this email already exists");
    err.statusCode = 400;
    throw err;
  }
  return User.create({ name, email: normalizedEmail, password });
};

const setAuthCookie = (res, user) => {
  const token = generateToken(user);
  setTokenCookie(res, token);
};

module.exports = { loginUser, registerUser, setAuthCookie };
