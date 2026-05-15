import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./QuizPage.css";
import he from "he";

function QuizPage() {
  const navigate = useNavigate();
  const [quizId, setQuizId] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/quiz/start");
        setQuizId(res.data.quizId);
        setQuestions(res.data.questions);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching quiz:", err);
        alert("Failed to load quiz.");
      }
    };

    fetchQuestions();
  }, []);

  const handleAnswer = async (selected) => {
    const currentQ = questions[currentIndex];
    try {
      const res = await axios.post("http://localhost:5000/api/quiz/answer", {
        quizId,
        questionId: currentQ.id,
        answer: selected,
      });

      const newTotal = totalScore + res.data.score;
      setTotalScore(newTotal);

      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(currentIndex + 1);
      } else {
        try {
          await axios.post("http://localhost:5000/api/quiz/submit", {
            quizId,
            userId,
            totalScore: newTotal,
          });
        } catch (submitErr) {
          console.error("Submit error:", submitErr);
        }

        navigate("/result", {
          state: {
            score: newTotal,
            total: questions.length * 100,
          },
        });
      }
    } catch (err) {
      console.error("Error submitting answer:", err);
      alert("Failed to submit answer.");
    }
  };

  if (loading) return <div className="quiz-container">Loading...</div>;
  if (questions.length === 0) return <div className="quiz-container">No questions found.</div>;

  const currentQ = questions[currentIndex];

  return (
    <div className="quiz-container">
      <h2>Question {currentIndex + 1} of {questions.length}</h2>
      <div className="question-box">
        <p className="question-text">{he.decode(currentQ.question)}</p>
        <div className="options">
          {currentQ.options.map((opt, idx) => (
            <button key={idx} className="option-btn" onClick={() => handleAnswer(opt)}>
              {he.decode(opt)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default QuizPage;
