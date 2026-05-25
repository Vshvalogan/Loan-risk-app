const { v4: uuidv4 } = require('uuid');
const Batch = require('../models/Batch');
const Customer = require('../models/Customer');
const AIProvider = require('../models/AIProvider');
const pdfService = require('../services/pdfService');
const aiService = require('../services/aiService');

// GET /api/batches
async function getAllBatches(req, res) {
  const batches = await Batch.find().sort({ createdAt: -1 });
  res.json({ success: true, batches });
}

// POST /api/batches
async function createBatch(req, res) {
  const batchId = uuidv4();
  const batch = await Batch.create({ batchId });
  res.status(201).json({ success: true, batch });
}

// GET /api/batches/:batchId
async function getBatch(req, res) {
  const batch = await Batch.findOne({ batchId: req.params.batchId });
  if (!batch) return res.status(404).json({ success: false, message: 'Batch not found' });
  res.json({ success: true, batch });
}

// POST /api/batches/:batchId/analyze
async function analyzeBatch(req, res) {
  const { batchId } = req.params;
  const batch = await Batch.findOne({ batchId });
  if (!batch) return res.status(404).json({ success: false, message: 'Batch not found' });
  if (batch.status === 'processing') {
    return res.status(409).json({ success: false, message: 'Batch is already being processed' });
  }

  const customers = await Customer.find({ batchId });
  if (customers.length === 0) {
    return res.status(400).json({ success: false, message: 'No customers to analyze' });
  }

  batch.status = 'processing';
  await batch.save();
  res.json({ success: true, message: 'Analysis started', batchId });

  (async () => {
    for (const customer of customers) {
      try {
        customer.status = 'processing';
        customer.analysis = {
          riskScore: null,
          riskCategory: null,
          eligibility: null,
          summary: '',
          keyFlags: [],
          recommendedLimit: 0,
        };
        customer.errorMessage = null;
        await customer.save();

        const bankStatementText = await pdfService.extractText(customer.bankStatementPath);
        const cibilReportText = customer.cibilReportPath
          ? await pdfService.extractText(customer.cibilReportPath)
          : '';

        customer.extractedText = { bankStatement: bankStatementText, cibilReport: cibilReportText };

        const analysis = await aiService.analyzeCustomer({
          bankStatementText,
          cibilReportText,
          cibilScoreManual: customer.cibilScoreManual,
        });

        customer.analysis = analysis;
        customer.status = 'done';
      } catch (err) {
        customer.status = 'error';
        customer.errorMessage = err.message;
      }
      await customer.save();
    }

    // Rank customers
    const doneCustomers = await Customer.find({ batchId, status: 'done' }).sort({ 'analysis.riskScore': 1 });
    for (let i = 0; i < doneCustomers.length; i++) {
      doneCustomers[i].rank = i + 1;
      await doneCustomers[i].save();
    }

    // Save which provider and model was used
    const activeProvider = await AIProvider.findOne({ isActive: true });
    if (activeProvider) {
      batch.aiProvider = activeProvider.name;
      batch.aiModel = activeProvider.model;
    }

    batch.status = 'completed';
    await batch.save();
  })().catch(async (err) => {
    console.error('Batch processing fatal error:', err);
    batch.status = 'failed';
    await batch.save();
  });
}

module.exports = { createBatch, getBatch, analyzeBatch, getAllBatches };