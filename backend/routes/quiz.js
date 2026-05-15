const express = require("express");
const Question = require("../models/Question");
const router = express.Router();
const activeQuizzes = new Map();
const axios = require("axios");


router.get("/start", async (req, res) => {
  try {
    const questions = await Question.aggregate([{ $sample: { size: 10 } }]);

    const quizId = Date.now().toString(); 
    const quizStartTime = Date.now();
    activeQuizzes.set(quizId, quizStartTime); 

    
    const questionsToSend = questions.map((q) => ({
      id: q._id,
      question: q.question,
      options: shuffle([...q.incorrect_answers, q.correct_answer])
    }));

    res.json({ quizId, questions: questionsToSend });
  } catch (err) {
    res.status(500).json({ error: "Failed to start quiz" });
  }
});


function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}


const { default: mongoose } = require("mongoose");


// POST /api/quiz/answer
router.post("/answer", async (req, res) => {
  try {
    const { quizId, questionId, answer } = req.body;

    
    const startTime = activeQuizzes.get(quizId);
    if (!startTime) {
      return res.status(400).json({ error: "Invalid or expired quiz session" });
    }

    
    const timeTaken = (Date.now() - startTime) / 1000;

    
    const question = await Question.findById(new mongoose.Types.ObjectId(questionId));
    if (!question) {
      return res.status(404).json({ error: "Question not found" });
    }

    
    const grade = answer === question.correct_answer ? 1 : 0;

    
    const e = 2.71828;
    const n = 100 * grade;
    const k = 0.2;
    const score = Number((n * Math.pow(e, -k * timeTaken)).toFixed(2));

    res.json({
      grade,
      time: timeTaken,
      score
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong." });
  }
});

const QuizResult = require("../models/QuizResult");
const User = require("../models/User");

//Submit
router.post("/submit", async (req, res) => {
  const { quizId, userId, totalScore } = req.body;

  try {
    const newResult = new QuizResult({
      quizId,
      userId,
      totalScore
    });

    await newResult.save();

    res.json({ message: "Quiz result saved successfully!" });
  } catch (err) {
    console.error("Quiz submit error:", err); 
    res.status(500).json({ error: "Failed to save result" });
  }

});

// GET /api/quiz/history/:userId
router.get("/history/:userId", async (req, res) => {
  try {
    const results = await QuizResult.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to retrieve quiz history" });
  }
});

router.get('/questions', async (req, res) => {
  try {
    const response = await axios.get('https://opentdb.com/api.php?amount=10&type=multiple');

    const formattedQuestions = response.data.results.map((q, index) => {
      const incorrect = q.incorrect_answers.map(ans => decodeURIComponent(ans));
      const correct = decodeURIComponent(q.correct_answer);
      const allAnswers = [...incorrect, correct].sort(() => Math.random() - 0.5);

      return {
        id: index + 1,
        question: decodeURIComponent(q.question),
        answers: allAnswers,
        // correct answer intentionally not included
      };
    });

    res.json(formattedQuestions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
});

// GET /api/quiz/leaderboard
// GET /api/quiz/leaderboard/top-scores
router.get("/leaderboard/top-scores", async (req, res) => {
  try {
    const topScores = await QuizResult.aggregate([
      {
        $group: {
          _id: "$userId",
          maxScore: { $max: "$totalScore" }  // The highest score
        }
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },
      {
        $project: {
          username: "$user.username",
          maxScore: 1
        }
      },
      { $sort: { maxScore: -1 } },
      { $limit: 10 }
    ]);

    res.json(topScores);
  } catch (err) {
    console.error("Top Score Leaderboard error:", err);
    res.status(500).json({ error: "Failed to fetch leaderboard (top scores)" });
  }
});



module.exports = router;

