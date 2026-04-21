const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
    itemName: { type: String, required: true },
    category: { type: String, required: true },
    stock: { type: Number, required: true },
    location: { type: String, required: true },
    status: { type: String, enum: ['Optimal', 'Warning', 'Critical'], default: 'Optimal' }
}, { timestamps: true });

module.exports = mongoose.model('Inventory', inventorySchema);
