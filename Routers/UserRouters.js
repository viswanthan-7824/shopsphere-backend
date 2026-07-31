const express = require("express");
const router = express.Router();
const {
  signupUser,
  loginUser,
  getUserProfile,
  getAllUsers,
  updateUserStatus,
  updateUserRole,
  deleteUser,
  verifyEmail,
  resetPassword,
} = require("../Controllers/UserController");
const { protect, admin } = require("../middlewares/authMiddleware");

router.post("/signup", signupUser);
router.post("/login", loginUser);
router.get("/profile", protect, getUserProfile);
router.post("/verify-email", verifyEmail);
router.post("/reset-password", resetPassword);

// Admin routes
router.route("/")
  .get(protect, admin, getAllUsers);

router.route("/:id")
  .delete(protect, admin, deleteUser);

router.route("/:id/status")
  .put(protect, admin, updateUserStatus);

router.route("/:id/role")
  .put(protect, admin, updateUserRole);

module.exports = router;