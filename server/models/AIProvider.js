const mongoose = require('mongoose');

const aiProviderSchema = new mongoose.Schema({
  name: { type: String, required: true },
  apiKey: { type: String, required: true },
  baseURL: { type: String, required: true },
  model: { type: String, required: true },
  isActive: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('AIProvider', aiProviderSchema);