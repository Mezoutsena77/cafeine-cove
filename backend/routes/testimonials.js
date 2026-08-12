const express = require('express');
const Testimonial = require('../models/Testimonial');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  const testimonials = await Testimonial.find({ approved: true }).sort({ createdAt: -1 });
  res.json(testimonials);
});

router.post('/', protect, async (req, res) => {
  const testimonial = await Testimonial.create({
    name: req.user.fullName,
    message: req.body.message,
    role: req.body.role || 'Customer',
    approved: false,
  });
  res.status(201).json(testimonial);
});

router.put('/:id/approve', protect, adminOnly, async (req, res) => {
  const testimonial = await Testimonial.findByIdAndUpdate(
    req.params.id,
    { approved: true },
    { new: true }
  );
  res.json(testimonial);
});

module.exports = router;
