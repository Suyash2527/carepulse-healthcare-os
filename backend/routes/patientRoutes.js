const express = require('express');
const { createPatient, getPatients, updatePatient, deletePatient } = require('../controllers/patientController');
const { protect, authorize } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/')
    .get(protect, getPatients)
    .post(protect, authorize('Admin', 'Doctor', 'Receptionist'), createPatient);

router.route('/:id')
    .put(protect, authorize('Admin', 'Doctor', 'Receptionist'), updatePatient)
    .delete(protect, authorize('Admin'), deletePatient);

module.exports = router;
