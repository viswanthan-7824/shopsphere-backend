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

// Admin endpoints
router.route("/admin/stats").get(protect, admin, getAdminStats);

// Public endpoints
router.route("/").get(getAllProducts);

// Admin / Public single product endpoints
router.route("/")
  .post(protect, admin, createProduct);

router.route("/:id")
  .get(getProductById)
  .put(protect, admin, updateProduct)
  .delete(protect, admin, deleteProduct);

module.exports = router;
