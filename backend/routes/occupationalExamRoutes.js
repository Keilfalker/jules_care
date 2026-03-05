const express = require('express');
const router = express.Router();
const examController = require('../controllers/occupationalExamController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

router.use(authMiddleware);
router.use(roleMiddleware(['doctor', 'nurse']));

router.post('/', examController.createExam);
router.get('/employee/:employeeId', examController.getEmployeeExams);

module.exports = router;
