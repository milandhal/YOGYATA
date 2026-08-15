# YOGYATA – AI Resume Analyzer & ATS Optimizer

YOGYATA is a full-stack AI-powered Resume Analysis and ATS Optimization platform designed to help job seekers evaluate, improve, and track their resumes.

The application uses Google Gemini AI to analyze uploaded resumes, identify ATS-related issues, detect missing keywords, evaluate resume quality, and generate improved bullet points. Users can also maintain multiple resume versions and monitor their ATS score progression through an interactive dashboard.

---

## 🚀 Features

### 📄 Resume Upload & Parsing

- Upload resumes in PDF format
- Extract text automatically from uploaded resumes
- Parse resumes into structured sections
- Maintain multiple versions of a resume

Supported resume sections include:

- Personal Information
- Professional Summary
- Education
- Experience
- Skills
- Projects

---

### 🤖 AI-Powered Resume Analysis

YOGYATA integrates Google Gemini AI to analyze resume content and provide actionable feedback.

The AI evaluates:

- ATS Score
- Keywords
- Resume Formatting
- Impact
- Clarity
- Resume Strengths
- Resume Issues
- Missing Keywords
- Bullet Point Quality

Users can also specify a target job role to make the analysis more relevant to their desired position.

---

### 📊 ATS Score & Breakdown

The platform provides an overall ATS score along with a detailed score breakdown:

- Keywords
- Formatting
- Impact
- Clarity

This allows users to understand exactly where their resume needs improvement.

---

### ✍️ AI Bullet Point Rewriting

YOGYATA identifies weak resume bullet points and generates improved versions that are:

- Action-oriented
- Measurable
- ATS-friendly
- Clear and concise
- Professionally written

Users can apply the recommended rewrites to create an improved resume version.

---

### 🔄 Resume Version Management

The platform supports resume versioning.

Users can:

- Create new resume versions
- Compare different versions
- Track changes
- Apply AI-generated improvements
- View previous versions
- Monitor ATS score improvements

---

### 📈 Analytics Dashboard

The dashboard provides insights into resume performance, including:

- Average ATS Score
- Best ATS Score
- Score Evolution
- Resume Performance
- Analysis History
- Common Resume Issues
- Frequently Missing Keywords
- Frequently Detected Keywords

---

### 🔐 Authentication

The application provides secure user authentication with:

- User Registration
- User Login
- User Logout
- Password hashing using bcrypt
- JWT-based authentication
- HTTP cookies
- Protected API routes
- Authentication rate limiting

---

# 🏗️ System Architecture

```text
                    ┌─────────────────────┐
                    │     User / Browser  │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   React Frontend    │
                    │       + Vite        │
                    └──────────┬──────────┘
                               │
                         REST API / Axios
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Express Backend   │
                    │      Node.js        │
                    └───────┬─────┬───────┘
                            │     │
              ┌─────────────┘     └──────────────┐
              ▼                                  ▼
      ┌─────────────────┐                ┌─────────────────┐
      │    MongoDB      │                │   Gemini AI     │
      │    Database     │                │    Analysis     │
      └─────────────────┘                └─────────────────┘
              │
              ▼
      Resume / Version /
      Analysis / User Data
