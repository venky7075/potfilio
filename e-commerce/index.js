const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const multer = require("multer");
const fs = require("fs");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const cookieParser = require("cookie-parser");

const Product = require("./models/product.js");
const User = require("./models/user.js");
const Cart = require("./models/cart.js");

dotenv.config();

const app = express();
const secretKey = process.env.mySecretKey || "secret123";

// ====== MongoDB connection ======
mongoose.connect("mongodb://127.0.0.1:27017/ecommerce")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// ====== Middleware ======
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(methodOverride("_method"));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ====== Multer setup for image uploads ======
const uploadDir = "public/uploads";
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// ====== JWT Middleware ======
const verifyUser = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).send("⚠️ Token not found. Please log in first.");
  }

  jwt.verify(token, secretKey, (err, user) => {
    if (err) return res.status(403).send("❌ Invalid or expired token.");
    req.user = user;
    next();
  });
};

// ====== Routes ======

// 🔹 Home / Login page
app.get("/e-commerce", (req, res) => res.render("login.ejs"));

// 🔹 Registration page
app.get("/e-commerce/register", (req, res) => res.render("register.ejs"));

// 🔹 Register user
app.post("/e-commerce/register", async (req, res) => {
  try {
    const { username, email, password, phone, role } = req.body;
    const existing = await User.findOne({ username });
    if (existing) return res.send("⚠️ User already exists");

    const hashed = await bcrypt.hash(password, 10);
    const isAdmin = role === "admin"; // ✅ convert to boolean

    const newUser = new User({
      username,
      email,
      password: hashed,
      phone,
      isAdmin,
    });

    await newUser.save();
    res.redirect("/e-commerce");
  } catch (err) {
    console.error("Registration error:", err);
    res.send("❌ Registration failed");
  }
});

// 🔹 Login user + issue JWT
app.post("/e-commerce/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });
    if (!user) return res.send("❌ User not found");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.send("❌ Incorrect password");

    // ✅ Generate JWT token
    const token = jwt.sign(
      { id: user._id, username: user.username, isAdmin: user.isAdmin || false },
      secretKey,
      { expiresIn: "2h" }
    );

    // ✅ Save token in cookie
    res.cookie("token", token, {
      httpOnly: true,
      path: "/",
      secure: false,
      maxAge: 2 * 60 * 60 * 1000, // 2 hours
    });

    // Redirect based on role
    if (user.isAdmin) {
      res.redirect("/e-commerce/admin/dashboard");
    } else {
      res.redirect("/e-commerce/products");
    }

  } catch (err) {
    console.error("Login error:", err);
    res.send("❌ Login failed");
  }
});

// 🔹 Products (protected)
app.get("/e-commerce/products", verifyUser, async (req, res) => {
  const products = await Product.find();
  const cart = await Cart.findOne({ userId: req.user.id });
  const cartCount = cart ? cart.items.length : 0;

  // 🧠 Debug check for your prices
  console.log("===== Product Price Type Check =====");
  products.forEach((p, i) => {
    console.log(
      `#${i + 1} ${p.name} →`,
      "price:", p.price,
      "| type:", typeof p.price
    );
  });
  console.log("====================================");

  res.render("products.ejs", { products, user: req.user, cartCount });
});


// 🔹 Admin dashboard (JWT protected)
app.get("/e-commerce/admin/dashboard", verifyUser, async (req, res) => {
  if (!req.user.isAdmin) return res.status(403).send("🚫 Admins only");
  const products = await Product.find();
  res.render("admin-dashboard.ejs", { products, user: req.user });
});

// 🔹 Add Product
app.post("/e-commerce/admin/add-product", verifyUser, upload.single("image"), async (req, res) => {
  if (!req.user.isAdmin) return res.status(403).send("🚫 Admins only");
  res.render("addproduct.ejs");});

  //adding product
app.post(
  "/e-commerce/admin/filled/add-product",
  upload.single("image"),
  async (req, res) => {
    try {
      const { name, description, price } = req.body;

      const image = req.file
        ? "/uploads/" + req.file.filename
        : "/images/placeholder.png";

      await Product.create({
        name,
        description,
        price: parseFloat(price),
        image,
      });

      res.redirect("/e-commerce/admin/dashboard");
    } catch (err) {
      console.error("Error adding product:", err);
      res.status(500).send("Failed to add product");
    }
  }
);
app.get("/e-commerce/admin/manageproducts", verifyUser, async (req, res) => {
  try {
    if (!req.user.isAdmin) return res.status(403).send("Admins only");

    const products = await Product.find();

    res.render("manage.ejs", { products });
  } catch (err) {
    console.error("Manage Products Error:", err);
    res.status(500).send("Error loading products");
  }
});

app.get("/e-commerce/admin/edit-product/:id", verifyUser, async (req, res) => {
  try {
    if (!req.user.isAdmin) return res.status(403).send("Admins only");

    const id = req.params.id;
    const product = await Product.findById(id);

    if (!product) return res.send("Product not found");

    res.render("edit.ejs", { product });
  } catch (err) {
    console.error("Edit product error:", err);
    res.status(500).send("Error loading product");
  }
});

// 🔹 Update Product
app.put("/e-commerce/admin/update-product/:id", verifyUser, upload.single("image"), async (req, res) => {
  if (!req.user.isAdmin) return res.status(403).send("🚫 Admins only");

  const { name, description, price } = req.body;
  const updateData = {
  name,
  description,
  price: parseFloat(price), // ✅ ensure it's numeric
};
  if (req.file) updateData.image = "/uploads/" + req.file.filename;

  await Product.findByIdAndUpdate(req.params.id, updateData);
  res.redirect("/e-commerce/admin/manageproducts");
});

// 🔹 Delete Product
app.delete("/e-commerce/admin/delete-product/:id", verifyUser, async (req, res) => {
  if (!req.user.isAdmin) return res.status(403).send("🚫 Admins only");
  await Product.findByIdAndDelete(req.params.id);
  res.redirect("/e-commerce/admin/manageproducts");
});

// 🔹 Logout
app.get("/e-commerce/logout", (req, res) => {
  res.clearCookie("token");
  res.redirect("/e-commerce");
});

// ===================== CART ROUTES =====================

// 🔹 Add item to cart
app.post("/e-commerce/cart/add", verifyUser, async (req, res) => {
  try {
    console.log("Add to cart hit:", req.body);

    const { productId, quantity } = req.body;
    const userId = req.user.id;

    if (!productId) {
      console.log("Missing productId");
      return res.status(400).send("Missing productId");
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    const existing = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (existing > -1) {
      cart.items[existing].quantity += Number(quantity || 1);
    } else {
      cart.items.push({ productId, quantity: Number(quantity) || 1 });
    }

    await cart.save();
    res.redirect("/e-commerce/cart");

  } catch (err) {
    console.error("Add to Cart error:", err);
    res.status(500).send("Failed to add to cart");
  }
});


// 🔹 View cart
app.get("/e-commerce/cart", verifyUser, async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.user.id })
      .populate("items.productId");

    if (!cart) {
      return res.render("cart.ejs", { cartItems: [], total: 0 });
    }

    // Remove items where product no longer exists
    cart.items = cart.items.filter(item => item.productId);

    // Safely calculate total
    const total = cart.items.reduce((sum, item) => {
      const price = item.productId?.price || 0;
      return sum + price * item.quantity;
    }, 0);

    res.render("cart.ejs", { cartItems: cart.items, total });

  } catch (err) {
    console.error("View Cart error:", err);
    res.status(500).send("❌ Failed to load cart");
  }
});
// 🔹 Update item quantity
app.post("/e-commerce/cart/update/:productId", verifyUser, async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;
    const cart = await Cart.findOne({ userId: req.user.id });
    if (!cart) return res.redirect("/e-commerce/cart");

    const item = cart.items.find(
      (item) => item.productId.toString() === productId
    );
    if (item) item.quantity = parseInt(quantity);

    await cart.save();
    res.redirect("/e-commerce/cart");
  } catch (err) {
    console.error("Update Cart error:", err);
    res.status(500).send("❌ Failed to update cart");
  }
});

// 🔹 Remove item from cart
app.post("/e-commerce/cart/remove/:productId", verifyUser, async (req, res) => {
  try {
    const { productId } = req.params;
    const cart = await Cart.findOne({ userId: req.user.id });
    if (!cart) return res.redirect("/e-commerce/cart");

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );

    await cart.save();
    res.redirect("/e-commerce/cart");
  } catch (err) {
    console.error("Remove Cart Item error:", err);
    res.status(500).send("❌ Failed to remove item");
  }
});

// 🔹 Clear entire cart
app.post("/e-commerce/cart/clear", verifyUser, async (req, res) => {
  try {
    await Cart.findOneAndDelete({ userId: req.user.id });
    res.redirect("/e-commerce/cart");
  } catch (err) {
    console.error("Clear Cart error:", err);
    res.status(500).send("❌ Failed to clear cart");
  }
});

// ====== Start Server ======
const PORT = 8080;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));







