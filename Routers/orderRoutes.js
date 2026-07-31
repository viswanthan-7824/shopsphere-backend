const express = require("express");
const router = express.Router();
const {
  addOrderItems,
  getOrderById,
  getMyOrders,
  getOrders,
  updateOrderStatus,
} = require("../Controllers/orderController");
const { protect, admin } = require("../middlewares/authMiddleware");

router.route("/")
  .post(protect, addOrderItems)
  .get(protect, admin, getOrders);

router.route("/myorders").get(protect, getMyOrders);
router.route("/:id").get(protect, getOrderById);
router.route("/:id/status").put(protect, admin, updateOrderStatus);

module.exports = router;
