# 🧬 NutriMind AI — Biological Intelligence Food & Health Assistant

NutriMind AI is a production-grade, AI-powered web application that transcends standard calorie tracking. It functions as a real-time decision-making assistant that understands user habits, uses contextual inputs (time, budget, location), provides actionable food recommendations, and generates intelligent health insights.

---

## 🏗️ Tech Stack

| Layer        | Technology                                      |
|-------------|--------------------------------------------------|
| **Frontend** | Next.js 16 (App Router), React, TypeScript, Tailwind CSS |
| **Backend**  | Node.js, Express, TypeScript                    |
| **Database** | Firebase Firestore                               |
| **Auth**     | Firebase Authentication (Google Sign-In)         |
| **AI**       | Google Gemini API                                |
| **Maps**     | Google Maps Places API                           |
| **PDF**      | PDFKit (Node.js)                                 |
| **Deploy**   | Docker, Google Cloud Run, Firebase Hosting       |

---

## 📂 Project Structure

```
nutrimind-ai/
├── frontend/                  # Next.js application
│   └── src/
│       └── app/
│           ├── layout.tsx     # Global layout (Manrope/Inter, dark theme)
│           ├── page.tsx       # Landing page
│           ├── dashboard/     # Smart Dashboard
│           ├── scanner/       # AI Food Scanner
│           ├── insights/      # Habit Intelligence & Weekly Reports
│           ├── emergency/     # Emergency Mode
│           ├── gamification/  # Achievements & Leaderboard
│           └── profile/       # Profile Settings
├── backend/                   # Express API server
│   ├── src/
│   │   ├── index.ts           # Server entry point & routes
│   │   └── services/
│   │       ├── ai.ts          # Gemini API integration
│   │       ├── pdf.ts         # PDFKit report generator
│   │       └── maps.ts        # Google Maps Places API
│   ├── Dockerfile             # Docker build for Cloud Run
│   └── tsconfig.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v20+
- npm
- A Google Gemini API key (get one at [aistudio.google.com](https://aistudio.google.com))
- (Optional) Google Maps API key for location features

### 1. Clone the repository
```bash
cd nutrimind-ai
```

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000)

### 3. Start the Backend
```bash
cd backend
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY
npm install
npm run dev
```
Backend runs at [http://localhost:5000](http://localhost:5000)

---

## 🔌 API Endpoints

| Method | Endpoint              | Description                        |
|--------|-----------------------|------------------------------------|
| GET    | `/api/health`         | Health check                       |
| POST   | `/api/recommendations`| AI meal recommendations            |
| POST   | `/api/emergency`      | Emergency meal suggestion          |
| POST   | `/api/reports/weekly` | Generate weekly health PDF report  |
| GET    | `/api/nearby`         | Nearby healthy food options        |

### Example: Get Meal Recommendations
```bash
POST /api/recommendations
Content-Type: application/json

{
  "userProfile": {
    "age": 28,
    "weight": 78,
    "goal": "fat_loss",
    "diet": "omnivore"
  },
  "context": {
    "timeOfDay": "lunch",
    "budget": "medium"
  }
}
```

---

## 🐳 Docker Deployment

### Build and run the backend locally with Docker:
```bash
cd backend
docker build -t nutrimind-backend .
docker run -p 5000:5000 --env-file .env nutrimind-backend
```

### Deploy to Google Cloud Run:
```bash
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/nutrimind-backend
gcloud run deploy nutrimind-backend \
  --image gcr.io/YOUR_PROJECT_ID/nutrimind-backend \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=your_key
```

---

## 🎨 Design System: "The Biological Intelligence Framework"

This application uses a custom design system built in Google Stitch with the following principles:

- **Deep Space Background** (`#10141a`) — No pure blacks
- **Neon Primary** (`#39FF14`) — Energy-emitting accents
- **No-Line Rule** — Boundaries via background color shifts, not borders
- **Glassmorphism** — Semi-transparent panels with `backdrop-blur(20px)`
- **Atmospheric Depth** — Soft, emission-based glows instead of drop shadows
- **Typography** — Manrope for display, Inter for body

---

## 🧩 Feature Overview

| Feature              | Status |
|----------------------|--------|
| Smart Dashboard       | ✅     |
| AI Meal Recommendations | ✅  |
| Food Scanner          | ✅     |
| Emergency Mode        | ✅     |
| Habit Intelligence    | ✅     |
| Gamification          | ✅     |
| Weekly PDF Report     | ✅     |
| Nearby Healthy Food   | ✅     |
| Profile Settings      | ✅     |
| Firebase Auth         | 🔧 Ready to integrate |
| Cloud Deployment      | 🔧 Dockerfile ready   |

---

## 📝 License

MIT
