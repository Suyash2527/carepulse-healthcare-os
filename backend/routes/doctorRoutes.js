const express = require('express');
const { addDoctor, getDoctors, updateDoctor, deleteDoctor } = require('../controllers/doctorController');
const { protect, authorize } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/')
    .get(protect, getDoctors)
    .post(protect, authorize('Admin'), addDoctor);

router.route('/:id')
    .put(protect, authorize('Admin'), updateDoctor)
    .delete(protect, authorize('Admin'), deleteDoctor);

module.exports = router;
