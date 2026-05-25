const Customer = require('../models/Customer');
const Batch = require('../models/Batch');

// POST /api/batches/:batchId/customers
async function addCustomer(req, res) {
  const { batchId } = req.params;
  const { name, cibilScoreManual } = req.body;

  const batch = await Batch.findOne({ batchId });
  if (!batch) return res.status(404).json({ success: false, message: 'Batch not found' });

  if (!req.files || !req.files.bankStatement) {
    return res.status(400).json({ success: false, message: 'Bank statement PDF is required' });
  }

  const bankStatementPath = req.files.bankStatement[0].path;
  const cibilReportPath = req.files.cibilReport ? req.files.cibilReport[0].path : null;

  const customer = await Customer.create({
    batchId,
    name,
    bankStatementPath,
    cibilReportPath,
    cibilScoreManual: cibilScoreManual ? Number(cibilScoreManual) : null,
  });

  batch.customerCount = await Customer.countDocuments({ batchId });
  await batch.save();

  res.status(201).json({ success: true, customer });
}

// GET /api/batches/:batchId/customers
async function getCustomers(req, res) {
  const { batchId } = req.params;
  const customers = await Customer.find({ batchId }).sort({ rank: 1, createdAt: 1 });
  res.json({ success: true, customers });
}

// GET /api/batches/:batchId/customers/:customerId
async function getCustomer(req, res) {
  const customer = await Customer.findById(req.params.customerId);
  if (!customer || customer.batchId !== req.params.batchId) {
    return res.status(404).json({ success: false, message: 'Customer not found' });
  }
  res.json({ success: true, customer });
}

// DELETE /api/batches/:batchId/customers/:customerId
async function deleteCustomer(req, res) {
  const customer = await Customer.findById(req.params.customerId);
  if (!customer || customer.batchId !== req.params.batchId) {
    return res.status(404).json({ success: false, message: 'Customer not found' });
  }

  await customer.deleteOne();

  const batch = await Batch.findOne({ batchId: req.params.batchId });
  if (batch) {
    batch.customerCount = await Customer.countDocuments({ batchId: req.params.batchId });
    await batch.save();
  }

  res.json({ success: true, message: 'Customer deleted' });
}

module.exports = { addCustomer, getCustomers, getCustomer, deleteCustomer };