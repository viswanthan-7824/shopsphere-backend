const express = require("express");
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getAdminStats,
} = require("../Controllers/productController");
const { protect, admin } = require("../middlewares/authMiddleware");

// Public endpoints
router.route("/").get(getAllProducts);
router.route("/:id").get(getProductById);

// Admin endpoints
router.route("/admin/stats").get(protect, admin, getAdminStats);
router.route("/").post(protect, admin, createProduct);
router.route("/:id")
  .put(protect, admin, updateProduct)
  .delete(protect, admin, deleteProduct);

module.exports = router;
