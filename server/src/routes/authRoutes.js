const express = require("express");
const {
  checkAuth,
  logout,
  login,
  register,
} = require("../controllers/authController");
const protect = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/check-auth", protect, checkAuth);
router.post("/login", login);
router.post("/register", register);
router.post("/logout", logout);

module.exports = router;
