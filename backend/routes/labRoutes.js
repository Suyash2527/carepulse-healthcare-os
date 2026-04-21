const express = require('express');
const router = express.Router();
const { getReports, createReport, updateReport, deleteReport } = require('../controllers/labController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getReports).post(protect, createReport);
router.route('/:id').put(protect, updateReport).delete(protect, deleteReport);

module.exports = router;
