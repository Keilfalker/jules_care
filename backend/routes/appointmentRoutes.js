const express = require('express');
const router = express.Router();
const appt = require('../controllers/appointmentController');
const { authMiddleware } = require('../middleware/auth');
router.use(authMiddleware);
router.get('/', appt.getAll);
router.post('/', appt.create);
router.put('/:id/check-in', appt.checkIn);
module.exports = router;
