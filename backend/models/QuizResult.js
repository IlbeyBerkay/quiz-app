const mongoose = require("mongoose");

const QuizResultSchema = new mongoose.Schema({
  quizId: String,
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  totalScore: Number
}, { timestamps: true }); 

module.exports = mongoose.model("QuizResult", QuizResultSchema);
