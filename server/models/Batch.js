const mongoose = require('mongoose');

const batchSchema = new mongoose.Schema({
  batchId: { type: String, required: true, unique: true },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed'],
    default: 'pending',
  },
  customerCount: { type: Number, default: 0 },
  aiProvider: { type: String, default: null },
  aiModel: { type: String, default: null },
}, { timestamps: true });

module.exports = mongoose.model('Batch', batchSchema);