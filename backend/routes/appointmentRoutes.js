const express = require('express');
const { createAppointment, getAppointments, updateAppointment, deleteAppointment } = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/')
    .get(protect, getAppointments)
    .post(protect, createAppointment);

router.route('/:id')
    .put(protect, updateAppointment)
    .delete(protect, deleteAppointment);

module.exports = router;
