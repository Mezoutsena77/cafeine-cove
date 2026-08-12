const express = require('express');
const { body, validationResult } = require('express-validator');
const Reservation = require('../models/Reservation');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.post(
  '/',
  [
    body('name').trim().notEmpty(),
    body('email').isEmail(),
    body('people').isInt({ min: 1 }),
    body('date').notEmpty(),
    body('time').notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const reservation = await Reservation.create(req.body);
    res.status(201).json(reservation);
  }
);

router.get('/', protect, adminOnly, async (req, res) => {
  const reservations = await Reservation.find().sort({ date: 1 });
  res.json(reservations);
});

module.exports = router;
