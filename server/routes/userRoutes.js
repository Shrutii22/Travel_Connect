const express = require("express");
const router = express.Router();
const { getProfile,getAllUsers,
  getUserById } = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/profile", authMiddleware, getProfile);
router.get("/", authMiddleware, getAllUsers);

router.get("/:id", authMiddleware, getUserById);
module.exports = router;