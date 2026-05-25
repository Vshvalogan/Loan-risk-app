const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  batchId: { type: String, required: true },
  name: { type: String, required: true },
  bankStatementPath: { type: String, required: true },
  cibilReportPath: { type: String, default: null },
  cibilScoreManual: { type: Number, default: null },
  extractedText: {
    bankStatement: { type: String, default: '' },
    cibilReport: { type: String, default: '' },
  },
  analysis: {
    riskScore: { type: Number, default: null },
    riskCategory: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Very High', null],
      default: null,
    },
    eligibility: {
      type: String,
      enum: ['Approved', 'Conditional', 'Rejected', null],
      default: null,
    },
    summary: { type: String, default: '' },
    keyFlags: { type: [String], default: [] },
    recommendedLimit: { type: Number, default: 0 },
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'done', 'error'],
    default: 'pending',
  },
  errorMessage: { type: String, default: null },
  rank: { type: Number, default: null },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Customer', customerSchema);