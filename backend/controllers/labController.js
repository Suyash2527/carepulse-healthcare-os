const LabReport = require('../models/LabReport');

exports.getReports = async (req, res) => {
    try {
        const reports = await LabReport.find().populate('patientId', 'name');
        res.json(reports);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createReport = async (req, res) => {
    try {
        const report = await LabReport.create(req.body);
        res.status(201).json(report);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateReport = async (req, res) => {
    try {
        const report = await LabReport.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(report);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteReport = async (req, res) => {
    try {
        await LabReport.findByIdAndDelete(req.params.id);
        res.json({ message: 'Report removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
