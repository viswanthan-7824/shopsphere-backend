const Product = require("../Models/product");
const User = require("../Models/user");
const Order = require("../Models/order");

// @desc    Get all products with filtering, searching, sorting & pagination
// @route   GET /api/products
// @access  Public
const getAllProducts = async (req, res) => {
  try {
    const pageSize = Number(req.query.limit) || 8;
    const page = Number(req.query.page) || 1;

    // Search query
    const keyword = req.query.keyword
      ? {
          name: {
            $regex: req.query.keyword,
            $options: "i",
          },
        }
      : {};

    // Filters
    const category = req.query.category ? { category: req.query.category } : {};
    const brand = req.query.brand ? { brand: req.query.brand } : {};
    
    // Price range filter
    let priceFilter = {};
    if (req.query.minPrice || req.query.maxPrice) {
      priceFilter.price = {};
      if (req.query.minPrice) priceFilter.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) priceFilter.price.$lte = Number(req.query.maxPrice);
    }

    // Rating filter
    const ratingFilter = req.query.rating
      ? { "ratings.average": { $gte: Number(req.query.rating) } }
      : {};

    // Combine all filters
    const filterQuery = {
      ...keyword,
      ...category,
      ...brand,
      ...priceFilter,
      ...ratingFilter,
      status: "Active", // Only return active products to normal users unless requested by admin
    };

    // If an admin requests products list, return all products including Inactive ones
    if (req.query.isAdmin === "true") {
      delete filterQuery.status;
    }

    // Sorting
    let sortQuery = { createdAt: -1 }; // Default newest
    if (req.query.sortBy) {
      if (req.query.sortBy === "price_asc") sortQuery = { price: 1 };
      else if (req.query.sortBy === "price_desc") sortQuery = { price: -1 };
      else if (req.query.sortBy === "rating") sortQuery = { "ratings.average": -1 };
    }

    const count = await Product.countDocuments(filterQuery);
    const products = await Product.find(filterQuery)
      .sort(sortQuery)
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    // Get unique categories and brands for filters sidebar
    const allProductsForFilters = await Product.find({ status: "Active" });
    const categories = [...new Set(allProductsForFilters.map((p) => p.category))];
    const brands = [...new Set(allProductsForFilters.map((p) => p.brand))];

    res.json({
      success: true,
      products,
      page,
      pages: Math.ceil(count / pageSize),
      totalProducts: count,
      categories,
      brands,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json({ success: true, product });
    } else {
      res.status(404).json({ success: false, message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a product (Admin only)
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
  try {
    const {
      name,
      brand,
      description,
      category,
      price,
      discount,
      stock,
      specifications,
      images,
      isFeatured,
      isTrending,
      isNewArrival,
      status,
    } = req.body;

    const product = new Product({
      name,
      brand,
      description,
      category,
      price,
      discount: discount || 0,
      stock,
      specifications: specifications || {},
      images: images || [],
      isFeatured: !!isFeatured,
      isTrending: !!isTrending,
      isNewArrival: !!isNewArrival,
      status: status || "Active",
    });

    const createdProduct = await product.save();
    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product: createdProduct,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update a product (Admin only)
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
  try {
    const {
      name,
      brand,
      description,
      category,
      price,
      discount,
      stock,
      specifications,
      images,
      isFeatured,
      isTrending,
      isNewArrival,
      status,
    } = req.body;

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    product.name = name !== undefined ? name : product.name;
    product.brand = brand !== undefined ? brand : product.brand;
    product.description = description !== undefined ? description : product.description;
    product.category = category !== undefined ? category : product.category;
    product.price = price !== undefined ? price : product.price;
    product.discount = discount !== undefined ? discount : product.discount;
    product.stock = stock !== undefined ? stock : product.stock;
    product.specifications = specifications !== undefined ? specifications : product.specifications;
    product.images = images !== undefined ? images : product.images;
    product.isFeatured = isFeatured !== undefined ? isFeatured : product.isFeatured;
    product.isTrending = isTrending !== undefined ? isTrending : product.isTrending;
    product.isNewArrival = isNewArrival !== undefined ? isNewArrival : product.isNewArrival;
    product.status = status !== undefined ? status : product.status;

    const updatedProduct = await product.save();
    res.json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete a product (Admin only)
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      await Product.findByIdAndDelete(req.params.id);
      res.json({ success: true, message: "Product removed successfully" });
    } else {
      res.status(404).json({ success: false, message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get dashboard metrics (Admin only)
// @route   GET /api/products/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalUsers = await User.countDocuments({ role: "Customer" });
    const totalOrders = await Order.countDocuments();

    // Calculate total revenue
    const orders = await Order.find({ isPaid: true });
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);

    // Get orders by status
    const pendingOrders = await Order.countDocuments({ status: "Pending" });
    const processingOrders = await Order.countDocuments({ status: "Processing" });
    const shippedOrders = await Order.countDocuments({ status: "Shipped" });
    const deliveredOrders = await Order.countDocuments({ status: "Delivered" });
    const cancelledOrders = await Order.countDocuments({ status: "Cancelled" });

    // Inventory status
    const outOfStock = await Product.countDocuments({ stock: 0 });
    const lowStock = await Product.countDocuments({ stock: { $gt: 0, $lte: 5 } });

    res.json({
      success: true,
      stats: {
        totalProducts,
        totalUsers,
        totalOrders,
        totalRevenue,
        ordersStatus: {
          pending: pendingOrders,
          processing: processingOrders,
          shipped: shippedOrders,
          delivered: deliveredOrders,
          cancelled: cancelledOrders,
        },
        inventory: {
          outOfStock,
          lowStock,
        },
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getAdminStats,
};
