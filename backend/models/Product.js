const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema(
  {
    productName: { type: String, required: true },
    SKU: { type: String, required: true },
    batchNumber: { type: String, required: true },
    manufacturingDate: { type: Date, required: true },
    expiryDate: { type: Date, required: true },
    quantity: { type: Number, required: true, min: 0 },
    arrivalDate: { type: Date, required: true },
    storeId: { type: String, required: true },
    riskScore: {
      level: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' },
      score: { type: Number, default: 0 }
    },
    status: {
      type: String,
      enum: ['OK', 'Near Expiry', 'Expired'],
      default: 'OK'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', ProductSchema);

