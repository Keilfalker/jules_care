const express = require('express');
const router = express.Router();
const appt = require('../controllers/appointmentController');
const { authMiddleware } = require('../middleware/auth');
router.get('/', authMiddleware, appt.getAll);
router.post('/', appt.create); // Public booking
router.put('/:id/check-in', authMiddleware, appt.checkIn);
module.exports = router;
