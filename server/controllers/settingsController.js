const AIProvider = require('../models/AIProvider');
const AIPrompt = require('../models/AIPrompt');

// ── PROVIDERS ──────────────────────────────────────────

async function getProviders(req, res) {
  const providers = await AIProvider.find().sort({ createdAt: -1 });
  res.json({ success: true, providers });
}

async function addProvider(req, res) {
  const { name, apiKey, baseURL, model } = req.body;
  if (!name || !apiKey || !baseURL || !model) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }
  const provider = await AIProvider.create({ name, apiKey, baseURL, model });
  res.status(201).json({ success: true, provider });
}

async function activateProvider(req, res) {
  await AIProvider.updateMany({}, { isActive: false });
  const provider = await AIProvider.findByIdAndUpdate(
    req.params.id, { isActive: true }, { new: true }
  );
  if (!provider) return res.status(404).json({ success: false, message: 'Provider not found' });
  res.json({ success: true, provider });
}

async function deleteProvider(req, res) {
  await AIProvider.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Provider deleted' });
}

// ── PROMPTS ────────────────────────────────────────────

async function getPrompts(req, res) {
  const prompts = await AIPrompt.find().sort({ createdAt: -1 });
  res.json({ success: true, prompts });
}

async function addPrompt(req, res) {
  const { name, systemPrompt, userPrompt } = req.body;
  if (!name || !systemPrompt || !userPrompt) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }
  const prompt = await AIPrompt.create({ name, systemPrompt, userPrompt });
  res.status(201).json({ success: true, prompt });
}

async function activatePrompt(req, res) {
  await AIPrompt.updateMany({}, { isActive: false });
  const prompt = await AIPrompt.findByIdAndUpdate(
    req.params.id, { isActive: true }, { new: true }
  );
  if (!prompt) return res.status(404).json({ success: false, message: 'Prompt not found' });
  res.json({ success: true, prompt });
}

async function updatePrompt(req, res) {
  const { name, systemPrompt, userPrompt } = req.body;
  const prompt = await AIPrompt.findByIdAndUpdate(
    req.params.id, { name, systemPrompt, userPrompt }, { new: true }
  );
  if (!prompt) return res.status(404).json({ success: false, message: 'Prompt not found' });
  res.json({ success: true, prompt });
}

module.exports = {
  getProviders, addProvider, activateProvider, deleteProvider,
  getPrompts, addPrompt, activatePrompt, updatePrompt
};