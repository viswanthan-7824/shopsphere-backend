const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

// Import Routers
const userRoutes = require("./Routers/UserRouters");
const productRoutes = require("./Routers/productRoutes");
const categoryRoutes = require("./Routers/categoryRoutes");
const orderRoutes = require("./Routers/orderRoutes");
const couponRoutes = require("./Routers/couponRoutes");

// Register Routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/coupons", couponRoutes);

// Base route
app.get("/", (req, res) => {
  res.json({ message: "E-Commerce Gadget API is running..." });
});

// Error handling middleware
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    success: false,
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

// MongoDB Connection
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URL || process.env.MONGO_URI;
  if (mongoUri) {
    try {
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10000 });
      console.log("MongoDB Connected Successfully");
      return;
    } catch (err) {
      console.error("Primary MongoDB connection failed:", err.message);
    }
  }

  // Fallback to local MongoDB if primary fails or is missing
  try {
    console.log("Falling back to local database...");
    await mongoose.connect("mongodb://127.0.0.1:27017/gadget_ecommerce", { serverSelectionTimeoutMS: 5000 });
    console.log("MongoDB Connected Successfully (Local)");
  } catch (localErr) {
    console.error("MongoDB Connection Error:", localErr.message);
  }
};
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});