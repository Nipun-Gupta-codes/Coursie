# Coursie - AI-Powered Dynamic Education Platform

## 🚀 Project Overview
**Coursie** is a next-generation education platform designed to generate **automated and dynamic courses and quizzes** using AI. The platform provides a one-stop solution for exam preparation, offering a seamless learning experience with modern UI/UX, multi-language support, and intelligent content generation powered by **Groq (Llama 3.3)**.

### 🔹 Key Features
- **AI-Powered Course Generation:** Groq-driven course and quiz generation (Llama 3.3 70B).
- **Multi-Language Support:** Supports **English and Hindi**.
- **Dark & Light Mode:** User-friendly theme toggle.
- **Smooth Transitions:** Elegant animations enhance user experience.
- **Fully Responsive:** Optimized for **desktop, tablet, and mobile**.
- **Secure Authentication:** NextAuth.js with Credentials, Google OAuth, and GitHub OAuth.
- **Real-time Progress Tracking:** Async course generation with live progress polling.
- **AI Chatbot:** Built-in AI assistant powered by Groq for learning support.
- **Scalable Architecture:** Built for easy integration with future APIs.

---

## 🔧 How It Works
1. **Course & Quiz Generation:** The platform dynamically generates course content and quizzes using Groq AI based on user input (topic, difficulty, duration).
2. **User Interaction:** Users can explore generated courses, take quizzes, and track progress on their dashboard.
3. **Adaptive UI:** The website supports theme switching and localization (English/Hindi).
4. **Smooth Navigation:** The app uses client-side routing and transitions for a seamless experience.

---

## 🛠️ Tech Stack
### Frontend:
- **Next.js 14 (App Router)** - Modern React framework for SSR and SSG.
- **Tailwind CSS** - Utility-first CSS for styling.
- **Framer Motion** - Smooth animations.
- **Radix UI** - Accessible component primitives.
- **Lucide React** - Icon library.

### Backend:
- **Next.js API Routes** - Serverless backend functions.
- **Prisma ORM** - Type-safe database client.
- **PostgreSQL** - Relational database (hosted on Supabase/Neon).
- **NextAuth.js** - Authentication (Credentials + Google + GitHub OAuth).
- **Groq (Llama 3.3 70B)** - AI-powered content generation.
- **bcrypt.js** - Secure password hashing.

---

## 📜 Database Schema
The project uses **7 Prisma models**:

| Model | Description |
|-------|------------|
| **User** | User accounts with email, password, OAuth support |
| **Course** | Generated courses with progress tracking |
| **Unit** | Course units/modules |
| **Chapter** | Chapter content with YouTube links and reading material |
| **Quiz** | AI-generated quizzes for courses |
| **QuizAttempt** | User quiz scores and answers |
| **GenCourse** | Course outlines before detailed generation |

---

## 🚀 Getting Started

### Prerequisites:
- **Node.js v18+**
- **npm**
- **PostgreSQL database** (Neon/Supabase recommended for free hosting)

### Step 1: Clone & Install
```bash
git clone https://github.com/YOUR_USERNAME/coursie.git
cd coursie
npm install
```

### Step 2: Set Up Environment Variables
Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```

Required variables:
| Variable | Required | How to Get |
|----------|----------|-----------|
| `DATABASE_URL` | ✅ Yes | [Neon](https://neon.tech) or [Supabase](https://supabase.com) (free) |
| `NEXTAUTH_SECRET` | ✅ Yes | Run: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `GROQ_API_KEY` | ✅ Yes | [Groq Console](https://console.groq.com/keys) (free) |
| `GOOGLE_CLIENT_ID/SECRET` | Optional | [Google Cloud Console](https://console.cloud.google.com) |
| `GITHUB_CLIENT_ID/SECRET` | Optional | [GitHub Developer Settings](https://github.com/settings/developers) |
| `UNSPLASH_ACCESS_KEY` | Optional | [Unsplash Developers](https://unsplash.com/developers) |
| `RECAPTCHA keys` | Optional | [Google reCAPTCHA](https://www.google.com/recaptcha/admin) |

### Step 3: Set Up Database
```bash
npx prisma generate
npx prisma db push
```

### Step 4: Run the App
```bash
npm run dev
```
Open `http://localhost:3000` 🎉

---

## ⚙️ Course Generation Flow

1. User inputs topic, difficulty level, and duration.
2. Groq AI generates a structured course outline.
3. User reviews and accepts the outline.
4. Backend asynchronously generates detailed content (units, chapters, reading material) using Groq.
5. Frontend polls `/api/generate-course/[user_id]/[course_id]/status` for real-time progress.
6. Course becomes available with YouTube video links and AI-generated reading material.

### Status Response Shape
```json
{
  "status": "generating | completed",
  "progress": {
    "percent": 75,
    "unitsCreated": 3,
    "completedUnits": 2,
    "totalIntendedUnits": 4,
    "totalChapters": 8
  }
}
```

---

## 📑 API Endpoints
| Method | Endpoint | Description |
|--------|---------|-------------|
| POST | `/api/signup` | User registration |
| POST | `/api/auth/[...nextauth]` | Authentication (NextAuth) |
| POST | `/api/generate-course/[user_id]` | Generate course outline |
| POST | `/api/generate-course/[user_id]/[course_id]/[id]` | Generate detailed course content |
| GET | `/api/generate-course/[user_id]/[course_id]/status` | Poll generation progress |
| GET | `/api/courses/[user_id]` | Get user's courses |
| POST | `/api/quizzes/[courseId]` | Generate quiz for a course |
| POST | `/api/chat` | AI chatbot interaction |

---

## 📌 Contribution Guidelines
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature-name`).
3. Commit changes (`git commit -m 'Add new feature'`).
4. Push to branch (`git push origin feature-name`).
5. Open a Pull Request.

---

## 📜 License
This project is licensed under the **MIT License**.