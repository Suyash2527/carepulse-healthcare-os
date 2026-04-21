const Bill = require('../models/Bill');

exports.generateBill = async (req, res) => {
    try {
        const bill = await Bill.create(req.body);
        res.status(201).json(bill);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.getBills = async (req, res) => {
    try {
        const bills = await Bill.find().populate('patientId');
        res.json(bills);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateBill = async (req, res) => {
    try {
        const bill = await Bill.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(bill);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteBill = async (req, res) => {
    try {
        await Bill.findByIdAndDelete(req.params.id);
        res.json({ message: 'Bill deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
