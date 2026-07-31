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
  try {
    // Attempt primary connection URL (from .env)
    await mongoose.connect(process.env.MONGO_URL, { serverSelectionTimeoutMS: 3000 });
    console.log("MongoDB Connected Successfully");
  } catch (err) {
    console.log("Primary MongoDB URL failed, falling back to local database...");
    try {
      await mongoose.connect("mongodb://127.0.0.1:27017/gadget_ecommerce");
      console.log("MongoDB Connected Successfully");
    } catch (localErr) {
      console.log("MongoDB not connected", localErr);
    }
  }
};
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});