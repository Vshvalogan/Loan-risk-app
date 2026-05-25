const OpenAI = require('openai');
const AIProvider = require('../models/AIProvider');
const AIPrompt = require('../models/AIPrompt');

async function analyzeCustomer({ bankStatementText, cibilReportText, cibilScoreManual }) {
  if (!bankStatementText || bankStatementText.length < 10) {
    throw new Error('Bank statement text is empty or too short to analyze.');
  }

  const provider = await AIProvider.findOne({ isActive: true });
  if (!provider) throw new Error('No active AI provider found. Please configure one in Settings.');

  const promptDoc = await AIPrompt.findOne({ isActive: true });
  if (!promptDoc) throw new Error('No active AI prompt found. Please configure one in Settings.');

  const cibilScore = cibilScoreManual != null ? String(cibilScoreManual) : 'Not provided';
  const cibilReport = cibilReportText || 'Not provided';

  const userPrompt = promptDoc.userPrompt
    .replace('{{BANK_STATEMENT}}', bankStatementText.slice(0, 6000))
    .replace('{{CIBIL_SCORE}}', cibilScore)
    .replace('{{CIBIL_REPORT}}', cibilReport.slice(0, 3000));

  const openai = new OpenAI({
    apiKey: provider.apiKey,
    baseURL: provider.baseURL,
  });

  // Build request — only add response_format for providers that support it
  const supportsJsonMode = ['groq', 'openai'].includes(provider.name.toLowerCase());

  const requestParams = {
    model: provider.model,
    max_tokens: 1000,
    messages: [
      { role: 'system', content: promptDoc.systemPrompt },
      { role: 'user', content: userPrompt },
    ],
  };

  if (supportsJsonMode) {
    requestParams.response_format = { type: 'json_object' };
  }

  const response = await openai.chat.completions.create(requestParams);

  let raw = response.choices[0].message.content;

  // Strip markdown code fences if present (Together AI / Cohere sometimes wrap in ```json)
  raw = raw.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

  const parsed = JSON.parse(raw);

  const required = ['riskScore', 'riskCategory', 'eligibility', 'summary', 'keyFlags', 'recommendedLimit'];
  for (const field of required) {
    if (parsed[field] === undefined) throw new Error(`AI response missing field: ${field}`);
  }

  return { ...parsed, _providerName: provider.name, _modelName: provider.model };
}

module.exports = { analyzeCustomer };