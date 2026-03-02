const express = require('express');
const router = express.Router();
const rep = require('../controllers/reportController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
router.use(authMiddleware);
router.use(roleMiddleware(['doctor', 'nurse']));
router.get('/stats', rep.getStats);
router.get('/export', rep.exportExcel);
module.exports = router;
