# YOGYATA - AI Resume Checker & Roaster

YOGYATA is a full-stack, AI-powered resume analysis application that evaluates resumes against ATS standards, provides actionable score breakdowns, suggests bullet point rewrites, and roasts resumes with AI-generated insights.

---

## 🛠️ Tech Stack

### **Frontend**
* **Framework & Build**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
* **Routing**: [React Router DOM v7](https://reactrouter.com/)
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + [Framer Motion](https://www.framer.com/motion/) + [Lucide React Icons](https://lucide.dev/)
* **State & Data Fetching**: [TanStack Query v5 (React Query)](https://tanstack.com/query) + [Axios](https://axios-http.com/)
* **Visualization & Reports**: [Recharts](https://recharts.org/) + [@react-pdf/renderer](https://react-pdf.org/)
* **File Upload**: `react-dropzone`

### **Backend**
* **Runtime & Framework**: [Node.js](https://nodejs.org/) (v20+) + [Express.js v5](https://expressjs.com/)
* **Database & ORM**: [MongoDB](https://www.mongodb.com/) + [Mongoose v8](https://mongoosejs.com/)
* **AI Engine**: [Google Gemini API](https://ai.google.dev/) (`@google/genai` / `@google/generative-ai`)
* **Security & Auth**: JWT (`jsonwebtoken`), Password Hashing (`bcrypt`), Cookie Parser, CORS, Rate Limiting (`express-rate-limit`)
* **Document Processing**: `pdf-parse` (PDF text extraction), `multer` (File upload handling), `diff` (Text comparisons)
* **Validation & Tooling**: [Zod](https://zod.dev/), `morgan`, `dotenv`, `nodemon`

---

## 📁 Project Structure

```
Yogyata/
├── backend/                  # Express.js REST API & Gemini AI Service
│   ├── src/
│   │   ├── controllers/      # Route handlers (Auth, Resumes, Analytics)
│   │   ├── models/           # Mongoose schemas (User, Resume)
│   │   ├── routes/           # Express API endpoints
│   │   ├── services/         # Gemini AI integration service
│   │   └── server.js         # Entry point
│   └── package.json
│
├── frontend/                 # Vite + React Frontend Application
│   └── ai-resume-checker-ui-boilerplate-code/
│       ├── src/
│       │   ├── api/          # API client and endpoints
│       │   ├── components/   # UI components (Landing, Dashboard, Analysis, UI)
│       │   ├── pages/        # Page routes (Dashboard, Resumes, Insights, Auth)
│       │   └── App.jsx
│       └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
* **Node.js**: `>= 20.x`
* **MongoDB**: Local MongoDB instance or MongoDB Atlas Connection URI
* **Google Gemini API Key**: [Get API Key](https://aistudio.google.com/)

---

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
COOKIE_NAME=arr_token
CLIENT_ORIGIN=http://localhost:5173
GEMINI_API_KEY=your_google_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
```

Run the backend development server:
```bash
npm run dev
```

---

### 2. Frontend Setup

```bash
cd frontend/ai-resume-checker-ui-boilerplate-code
npm install
```

Run the frontend development server:
```bash
npm run dev
```

The application will be accessible at `http://localhost:5173`.