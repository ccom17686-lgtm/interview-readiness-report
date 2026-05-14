# 🚀 AI CareerForge | The Future of Interview Readiness

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Speed](https://img.shields.io/badge/Assessment-Under%202%20Mins-green.svg)](#)
[![Tech](https://img.shields.io/badge/Tech-Vanilla%20JS%20%2B%20CSS3-blue.svg)](#)

**AI CareerForge** is a high-performance, AI-simulated assessment engine designed to solve the "Preparation Gap" for graduating students. In less than 120 seconds, it evaluates a candidate across four critical pillars to provide an objective **Interview Readiness Score**.

---

## 📽️ Project Demo
> **[Watch the Video Demonstration](https://drive.google.com/file/d/14qDYU2iBH-ZeHde8ah8ua1qcjFjGkrmf/view?usp=sharing)**
> *Mandatory for Hackathon Submission*

---

## 🌟 Key Features

### 1. The 4-Pillar Evaluation Engine
- **Technical Competency**: Domain-specific skill mapping.
* **Resume Impact**: Automated "impact-word" scanning and measurable result detection.
* **Communication Clarity**: STAR-method evaluation (Situation, Task, Action, Result).
* **Portfolio Strength**: Digital presence and project validation.

---

## 🎯 Our Project Approach

To build a truly effective readiness tool, we followed a **Candidate-First Methodology**:

### 1. Speed-to-Insight (The 2-Minute Rule)
We identified that traditional career assessments are long and tedious. Our approach uses **Client-Side Intelligence** (Vanilla JS) to ensure the entire evaluation—from PDF upload to roadmap generation—happens in under 2 minutes without any server lag.

### 2. The 4-Pillar Multi-Modal Analysis
Instead of just checking a resume, our engine cross-references four distinct data points:
- **Technical Mapping**: Aligning user specialization with industry-standard skills.
- **Signal Extraction**: Using **PDF.js** to scan for "Impact Verbs" and quantifiable markers that recruiters actually look for.
- **Behavioral Logic**: Implementing the STAR method framework into a quick-response assessment.
- **Validation**: Verifying GitHub/Portfolio signals to ensure "Proof of Work" matches the resume claims.

### 3. Intelligence & Mismatch Detection
Our algorithm doesn't just score; it **thinks**. If a user selects "Frontend" but uploads a "Data Science" resume, the system triggers a **Cross-Domain Mismatch Alert**, helping candidates fix their market alignment before they apply.

### 4. Actionable Roadmaps
The goal isn't just a score—it's improvement. We integrated **AI-driven Roadmap Generation** to provide a personalized 7-day plan, turning the assessment into a bridge toward employment.

---

### 2. Instant AI Intelligence
- **Zero-Lag Analysis**: Real-time processing of complex data points.
- **Personalized 7-Day Roadmap**: Day-by-day action plan tailored to your specific gaps.
- **PDF Export**: Professional, recruiter-ready readiness reports generated instantly.

---

## 🏗️ Technical Architecture

```mermaid
graph TD
    A[User Input] --> B{Assessment Engine}
    B --> C[Technical Parser]
    B --> D[Resume Impact Scraper]
    B --> E[STAR Logic Analyzer]
    B --> F[Portfolio Validator]
    C & D & E & F --> G[Weighted Scoring Algorithm]
    G --> H[Results Dashboard]
    H --> I[PDF Generation Service]
    H --> J[7-Day Dynamic Roadmap]
```

---

## 🛠️ Tech Stack
- **Frontend**: Vanilla HTML5, CSS3 (Glassmorphism UI), ES6+ JavaScript.
- **Icons**: Lucide Icons.
- **PDF Service**: html2pdf.js.
- **Animations**: GPU-accelerated CSS Keyframes.

---

## 🚀 Getting Started

Follow these steps to run the AI CareerForge platform on your local machine:

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/ai-careerforge.git
cd ai-careerforge
```

### 2. Run the Application (Recommended Method)
For the best experience (especially for PDF scanning and animations), we recommend running the project via a local development server.

**Option A: Using Node.js (Easiest)**
If you have Node.js installed, run this command in your terminal:
```bash
npx serve .
```
Then open `http://localhost:3000` in your browser.

**Option B: Using VS Code Live Server**
1. Open the folder in VS Code.
2. Click the **"Go Live"** button in the bottom right corner.

### 3. Quick Launch (Alternative)
If you don't have Node.js:
- **Windows**: Simply double-click the `run_app.bat` file in the root folder.
- **Universal**: Open `index.html` directly in any modern web browser (Chrome, Edge, or Brave recommended).

---

Built for the **AI CareerForge Hackathon** by **nsaidTalks**.
