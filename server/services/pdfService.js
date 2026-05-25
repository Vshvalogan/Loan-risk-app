const pdfParse = require('pdf-parse');
const fs = require('fs');

async function extractText(filePath) {
  if (!filePath || !fs.existsSync(filePath)) return '';
  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);
  // Clean up excessive whitespace
  return data.text.replace(/\s+/g, ' ').trim();
}

module.exports = { extractText };