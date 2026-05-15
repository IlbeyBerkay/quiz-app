const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  category: String,
  difficulty: String,
  type: String,
  incorrect_answers: [String],
  correct_answer: String
});

module.exports = mongoose.model("Question", questionSchema);
