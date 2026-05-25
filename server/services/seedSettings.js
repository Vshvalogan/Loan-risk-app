require('dotenv').config();
const mongoose = require('mongoose');
const AIProvider = require('../models/AIProvider');
const AIPrompt = require('../models/AIPrompt');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  // Clear existing
  await AIProvider.deleteMany({});
  await AIPrompt.deleteMany({});

  // Seed providers
  await AIProvider.create([
    {
      name: 'Groq',
      apiKey: process.env.GROQ_API_KEY || 'your-groq-key',
      baseURL: 'https://api.groq.com/openai/v1',
      model: 'llama-3.3-70b-versatile',
      isActive: true,
    },
    {
      name: 'OpenAI',
      apiKey: 'your-openai-key',
      baseURL: 'https://api.openai.com/v1',
      model: 'gpt-4o',
      isActive: false,
    },
    {
      name: 'Cohere',
      apiKey: 'your-cohere-key',
      baseURL: 'https://api.cohere.com/compatibility/v1',
      model: 'command-r-plus',
      isActive: false,
    },
  ]);

  // Seed default prompt
  await AIPrompt.create({
    name: 'Default Risk Analysis Prompt',
    systemPrompt: `You are a senior bank credit risk analyst AI. Your job is to analyze customer financial data and produce a structured JSON risk assessment. Be objective, data-driven, and thorough. Always return valid JSON only — no markdown, no preamble, no backticks.`,
    userPrompt: `Analyze the following customer financial data and return ONLY a JSON object with exactly these fields:
- riskScore: number from 0 to 100 (0 = no risk, 100 = maximum risk)
- riskCategory: one of "Low" | "Medium" | "High" | "Very High"
- eligibility: one of "Approved" | "Conditional" | "Rejected"
- summary: a 2-3 sentence narrative explaining the assessment
- keyFlags: an array of strings listing specific red flags and green flags. Prefix risks with "⚠️" and positives with "✅"
- recommendedLimit: suggested maximum loan amount in INR as a number (use 0 if Rejected)

Guidelines:
- riskScore < 30 → Low, likely Approved
- riskScore 30-59 → Medium, Conditional
- riskScore 60-79 → High, Conditional or Rejected
- riskScore >= 80 → Very High, Rejected

--- BANK STATEMENT ---
{{BANK_STATEMENT}}

--- CIBIL SCORE ---
{{CIBIL_SCORE}}

--- CIBIL REPORT ---
{{CIBIL_REPORT}}`,
    isActive: true,
  });

  console.log('Seeded AI providers and prompts successfully!');
  process.exit(0);
}

seed().catch(console.error);