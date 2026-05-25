const mongoose = require('mongoose');

const aiPromptSchema = new mongoose.Schema({
  name: { type: String, required: true },
  systemPrompt: { type: String, required: true },
  userPrompt: { type: String, required: true },
  isActive: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('AIPrompt', aiPromptSchema);