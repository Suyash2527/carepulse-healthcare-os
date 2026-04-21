const mongoose = require('mongoose');

const labReportSchema = new mongoose.Schema({
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    testName: { type: String, required: true },
    status: { type: String, enum: ['Pending', 'In Progress', 'Verified'], default: 'Pending' },
    reportDate: { type: Date, default: Date.now },
    result: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('LabReport', labReportSchema);
