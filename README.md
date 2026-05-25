# 🏦 Loan Risk Analyzer

An AI-powered loan risk assessment tool. Upload customer bank statements and CIBIL reports to get instant risk scores, eligibility verdicts, and recommended loan limits.

---

## ✨ Features

- Upload bank statements and CIBIL reports as PDFs
- AI-powered risk scoring (0–100)
- Eligibility verdict — Approved / Conditional / Rejected
- Recommended loan limit in INR
- Batch processing — analyse multiple customers at once
- Re-analyse batches with a different AI provider
- Configurable AI providers (Groq, Cohere, Featherless, Together AI)
- Configurable AI prompts from the UI
- Full analysis history

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Backend | Node.js + Express |
| Database | MongoDB |
| AI | Groq / Cohere / Featherless (configurable) |
| PDF Parsing | pdf-parse |
| Package Manager | Bun |

---

## ✅ Prerequisites

Before you start, make sure you have:

- [Bun](https://bun.sh) installed — `curl -fsSL https://bun.sh/install | bash`
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally
- A free AI provider API key — get one from:
  - [Groq](https://console.groq.com) (recommended — fastest and free)
  - [Cohere](https://dashboard.cohere.com/api-keys) (free tier)
  - [Featherless](https://featherless.ai) (free, many models)

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/loan-risk-app.git
cd loan-risk-app
```

### 2. Setup the backend
```bash
cd server
bun install
```

Create your environment file:
```bash
cp .env.example .env
```

Open `server/.env` and fill in:
```bash
PORT=8080
MONGO_URI=mongodb://localhost:27017/loan-risk-app
UPLOADS_DIR=./uploads
```

### 3. Setup the frontend
```bash
cd ../client
bun install
```

Create your environment file:
```bash
cp .env.example .env
```

Open `client/.env` and fill in:
```bash
VITE_API_URL=http://localhost:8080/api
```

### 4. Seed the database
This creates the default AI prompt in the database. Run once:
```bash
cd ../server
node services/seedSettings.js
```

### 5. Start the backend
Open a terminal in the `server` folder:
```bash
cd server
bun run dev
```

You should see:
MongoDB connected
Server running on port 8080

### 6. Start the frontend
Open a **new terminal** in the `client` folder:
```bash
cd client
bun run dev
```

You should see:
VITE ready in Xms
Local: http://localhost:5173/

### 7. Configure your AI provider
1. Open **http://localhost:5173**
2. Click **⚙️ AI Settings** in the top right
3. Click **+ Add Provider**
4. Select a preset (Groq recommended) and enter your API key
5. Click **Save Provider** then **Set Active**

---

## 📖 How to Use

### Start a New Batch
1. Go to **http://localhost:5173**
2. Click **+ Start New Batch**
3. Add customers one by one:
   - Enter customer name
   - Upload bank statement PDF (required)
   - Upload CIBIL report PDF (optional) or enter manual CIBIL score
4. Click **🚀 Analyze All Customers**
5. Wait for AI analysis to complete
6. View ranked results

### View an Existing Batch
1. Click any batch card on the home page
2. Click a customer card to view their full analysis
3. Click **View Results** for the ranked leaderboard
4. Click **Re-Analyse All** to re-run with the current active AI provider

### Change AI Provider
1. Go to **⚙️ AI Settings**
2. Add a new provider or set an existing one as active
3. Go back and re-analyse any batch

---

## 🧪 Sample Test Data

Use these to test the app end to end:

| Customer | CIBIL Score | Expected Result |
|----------|------------|----------------|
| Rahul Sharma | 780 | Low Risk — Approved |
| Priya Mehta | 650 | Medium Risk — Conditional |
| Amit Patel | 520 | High Risk — Rejected |

Sample bank statement PDFs for these customers are available in the `/sample-data` folder.

---

## 🔑 Supported AI Providers

| Provider | Base URL | Free | Notes |
|----------|----------|------|-------|
| Groq | `https://api.groq.com/openai/v1` | ✅ | Fastest, recommended |
| Cohere | `https://api.cohere.com/compatibility/v1` | ✅ | Model: `command-r-plus-08-2024` |
| Featherless | `https://api.featherless.ai/v1` | ✅ | Many open source models |
| Together AI | `https://api.together.xyz/v1` | ⚠️ | Free credits only |
| OpenAI | `https://api.openai.com/v1` | ❌ | Paid |

---

## 📁 Project Structure
Loan-risk-app/
├── client/                  # React frontend
│   └── src/
│       ├── api/             # Axios API calls
│       ├── components/      # Reusable UI components
│       ├── hooks/           # React Query hooks
│       └── pages/           # Page components
├── server/                  # Express backend
│   ├── controllers/         # Route handlers
│   ├── middleware/          # Multer, error handler
│   ├── models/              # Mongoose schemas
│   ├── routes/              # Express routers
│   ├── services/            # AI, PDF services
│   └── uploads/             # Uploaded PDFs (gitignored)
└── README.md

---

## ⚠️ Troubleshooting

**Port already in use:**
```bash
lsof -ti:8080 | xargs kill -9
```

**MongoDB not connecting:**
Make sure MongoDB is running:
```bash
brew services start mongodb-community
```

**AI analysis failing:**
- Check your API key is correct in Settings
- Make sure the provider is set as Active
- Check the model name matches exactly what the provider supports

**Vite/Tailwind errors:**
The project uses plain CSS inline styles — no Tailwind required.

---
