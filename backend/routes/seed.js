const express = require("express");
const axios = require("axios");
const Question = require("../models/Question");

const router = express.Router();

router.get("/seed", async (req, res) => {
  try {
    const response = await axios.get("https://opentdb.com/api.php?amount=50&type=multiple");

    const formatted = response.data.results.map((q) => ({
      question: q.question,
      category: q.category,
      difficulty: q.difficulty,
      type: q.type,
      incorrect_answers: q.incorrect_answers,
      correct_answer: q.correct_answer
    }));

    await Question.insertMany(formatted);

    res.json({ message: "Questions seeded successfully!" });
  } catch (error) {
    res.status(500).json({ error: "Failed to seed questions" });
  }
});

module.exports = router;
