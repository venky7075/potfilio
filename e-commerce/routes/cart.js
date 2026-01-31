const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { authenticateJWT } = require('../middleware/auth');

// ===== Add Product to Cart =====
router.post('/add/:productId', authenticateJWT, async (req, res) => {
  try {
    const productId = req.params.productId;
    const userId = req.user.id;

    let cartItem = await Cart.findOne({ user: userId, product: productId });

    if (cartItem) {
      cartItem.quantity += 1; // increase quantity if already in cart
    } else {
      cartItem = new Cart({ user: userId, product: productId, quantity: 1 });
    }

    await cartItem.save();
    res.json({ message: 'Product added to cart', cart: cartItem });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ===== View Cart =====
router.get('/', authenticateJWT, async (req, res) => {
  try {
    const userId = req.user.id;
    const cartItems = await Cart.find({ user: userId }).populate('product');
    res.render('cart.ejs', { cartItems });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// ===== Remove Item from Cart =====
router.delete('/remove/:id', authenticateJWT, async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item removed from cart' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ===== Clear Cart =====
router.delete('/clear', authenticateJWT, async (req, res) => {
  try {
    await Cart.deleteMany({ user: req.user.id });
    res.json({ message: 'Cart cleared' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
