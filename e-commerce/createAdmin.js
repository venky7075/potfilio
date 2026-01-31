const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/user.js");

mongoose.connect("mongodb://127.0.0.1:27017/ecommerce")
  .then(async () => {
    const hashedPassword = await bcrypt.hash("admin123", 10);

    await User.create({
      username: "admin",
      email: "admin@example.com",
      password: hashedPassword,
      phone: "0000000000",
      isAdmin: true
    });

    console.log("✔ Admin user created successfully!");
    process.exit();
  })
  .catch(err => {
    console.error("❌ Error creating admin:", err);
    process.exit();
  });
