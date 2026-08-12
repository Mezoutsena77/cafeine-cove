const express = require('express');
const Order = require('../models/Order');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// Create an order (checkout) - customer must be logged in
router.post('/', protect, async (req, res) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Order must include at least one item' });
    }
    const order = await Order.create({ user: req.user._id, items });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Logged-in user's own orders
router.get('/mine', protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

// Admin: all orders / bill.php equivalent
router.get('/', protect, adminOnly, async (req, res) => {
  const orders = await Order.find().populate('user', 'fullName email').sort({ createdAt: -1 });
  const grandTotal = orders.reduce((sum, o) => sum + o.total, 0);
  res.json({ orders, grandTotal });
});

router.put('/:id/status', protect, adminOnly, async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
});

module.exports = router;
