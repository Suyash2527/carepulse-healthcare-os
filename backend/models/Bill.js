const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    amount: { type: Number, required: true },
    paymentStatus: { 
        type: String, 
        enum: ['Paid', 'Unpaid', 'Pending'], 
        default: 'Pending' 
    },
    date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Bill', billSchema);
