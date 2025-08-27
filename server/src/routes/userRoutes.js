const express = require("express");
const {
  addFriend,
  updateName,
  fetchMessages,
} = require("../controllers/userController");
const protect = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/add-friend", protect, addFriend);
router.post("/update-name", protect, updateName);
router.post("/fetch-messages", protect, fetchMessages);

module.exports = router;
