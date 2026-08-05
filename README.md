# TrustDefend: Smart Job Verification 🛡️

TrustDefend is a proactive, AI-powered cybersecurity platform built on the MERN stack designed to protect freshers and job seekers from digital recruitment fraud.

## 🚀 Features
1. **Automated Scam Detection**: Instantly catches structural spam and domain anomalies.
2. **Offer Letter Forgery Verification**: Uses Computer Vision (OCR) to detect fake logos and tampered text.
3. **Live Corporate Job Matching**: Cross-references job roles with official company portals.
4. **Community-Driven Threat Alerts**: Real-time database of known recruitment scams.
5. **Real-Time Security Dashboard**: Provides a clear 0-100 risk score and threat report.

## 🛠️ Technology Stack
* **Frontend**: React.js, Tailwind CSS
* **Backend**: Node.js, Express.js
* **Database**: MongoDB Atlas
* **Artificial Intelligence**: Google Gemini (LLMs for NLP & OCR)
* **Storage**: Cloudinary (Zero-trust Blob Storage)

## 📂 Project Structure

```text
TrustDefend/
├── backend/                  # Node.js & Express API
│   ├── src/
│   │   ├── controllers/      # Route logic & AI processing
│   │   ├── models/           # MongoDB Mongoose schemas
│   │   └── routes/           # API route definitions
│   ├── scripts/              # Utility and training scripts
│   ├── .env                  # Backend Secrets (Ignored in Git)
│   └── index.js              # Server entry point
│
└── frontend/                 # React.js SPA
    ├── src/
    │   ├── components/       # Reusable UI components
    │   ├── pages/            # Main application views (Dashboard, Verify, etc.)
    │   └── assets/           # Images and static files
    ├── .env                  # Frontend Secrets (Ignored in Git)
    └── index.html            # App entry point
```

## ⚙️ How to Run Locally

### 1. Start the Backend
```bash
cd backend
npm install
npm run dev
```

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```

> **Note:** You must configure your own `.env` files with your API keys to run the AI engine locally.

---
*Developed as a Capstone Project.*
