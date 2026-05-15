# 🧠 Quiz App

A full-stack web application where users can register, log in, solve quizzes with a time-based scoring system, view their quiz history, and compete with others on a leaderboard.

---

## 🚀 Features

- User registration and JWT-based authentication
- 10 random questions per quiz session
- Time-based exponential scoring system (faster answer → higher score)
- Quiz history tracking
- Leaderboard based on highest scores

---

## 🛠️ Tech Stack

**Backend**
- Node.js & Express
- MongoDB & Mongoose
- JWT (JSON Web Token)
- bcrypt (password hashing)

**Frontend**
- React 18
- React Router DOM v6
- Axios

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (v16+)
- [MongoDB](https://www.mongodb.com) (local installation or free cloud via [Atlas](https://www.mongodb.com/atlas))

---

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/quiz-app.git
cd quiz-app
```

---

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/quiz-app
JWT_SECRET=myverysecretkey123
```

> If you're using MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

Start the server:

```bash
node server.js
```

---

### 3. Seed the database (one-time)

While the backend is running, open your browser and navigate to:

```
http://localhost:5000/api/seed
```

---

### 4. Frontend setup

```bash
cd frontend
npm install
npm start
```

The app will open at `http://localhost:3000`.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/seed` | Seed questions into the database |
| GET | `/api/quiz/start` | Start a quiz (10 random questions) |
| POST | `/api/quiz/answer` | Submit an answer and receive score |
| POST | `/api/quiz/submit` | Save quiz result |
| GET | `/api/quiz/history/:userId` | Get user quiz history |
| GET | `/api/quiz/leaderboard/top-scores` | Get leaderboard |

---

## 📁 Project Structure

```
quiz-app/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Question.js
│   │   └── QuizResult.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── quiz.js
│   │   └── seed.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       │   └── Navbar.js
│       ├── pages/
│       │   ├── HomePage.js
│       │   ├── LoginPage.js
│       │   ├── RegisterPage.js
│       │   ├── QuizPage.js
│       │   ├── ResultPage.js
│       │   ├── HistoryPage.js
│       │   └── LeaderboardPage.js
│       └── App.js
└── questions.json
```

---

## 🔒 Security Note

Never push your `.env` file to GitHub. The `.gitignore` file in this project already excludes it, along with `node_modules`.
