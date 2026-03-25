const mongoose = require('mongoose');
const vendorSchema = mongoose.Schema({
  storeName: { type: String, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['pending','approved','rejected'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Vendor', vendorSchema);