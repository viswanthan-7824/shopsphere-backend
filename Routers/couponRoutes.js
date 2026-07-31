const express = require("express");
const router = express.Router();
const {
  getCoupons,
  createCoupon,
  deleteCoupon,
  applyCoupon,
} = require("../Controllers/couponController");
const { protect, admin } = require("../middlewares/authMiddleware");

router.route("/")
  .get(protect, admin, getCoupons)
  .post(protect, admin, createCoupon);

router.route("/apply").post(protect, applyCoupon);
router.route("/:id").delete(protect, admin, deleteCoupon);

module.exports = router;
