const express = require('express');
const { generateBill, getBills, updateBill, deleteBill } = require('../controllers/billController');
const { protect, authorize } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/')
    .get(protect, getBills)
    .post(protect, authorize('Admin'), generateBill);

router.route('/:id')
    .put(protect, authorize('Admin'), updateBill)
    .delete(protect, authorize('Admin'), deleteBill);

module.exports = router;
