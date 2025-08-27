const asyncHandler = require("express-async-handler");
const {
  loginUser,
  registerUser,
  setAuthCookie,
} = require("../services/authService");
const { validateEmailAndPassword } = require("../utils/validators");
const { sendResponse } = require("../utils/response");
const { userDTO } = require("../dto/userDTO");

// Check Auth
const checkAuth = asyncHandler(async (req, res) => {
  sendResponse(res, 200, true, "Authenticated", { user: userDTO(req.user) });
});

// Login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  validateEmailAndPassword(email, password);

  const user = await loginUser(email, password);
  setAuthCookie(res, user);

  sendResponse(res, 200, true, "Login successful", { user: userDTO(user) });
});

// Register
const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  validateEmailAndPassword(email, password);
  if (!name || name.trim().length < 2) {
    const err = new Error("Please provide a valid name (min 2 chars)");
    err.statusCode = 400;
    throw err;
  }

  const user = await registerUser(name.trim(), email, password);
  setAuthCookie(res, user);

  sendResponse(res, 201, true, "User registered successfully", {
    user: userDTO(user),
  });
});

// Logout
const logout = asyncHandler(async (req, res) => {
  res.clearCookie("token");
  sendResponse(res, 200, true, "Logged out");
});

module.exports = { checkAuth, login, register, logout };
