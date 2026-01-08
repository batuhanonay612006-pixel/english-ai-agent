import { useState } from "react";

// B2 – Correlative Conjunctions Questions
const questions = [
  {
    question: "She is interested in both science ___ art.",
    answer: "and",
  },
  {
    question: "He not only speaks English ___ also understands French.",
    answer: "but",
  },
  {
    question: "You can either stay here ___ come with us.",
    answer: "or",
  },
  {
    question: "Neither the manager ___ the employees knew about the change.",
    answer: "nor",
  },
  {
    question: "They are both talented ___ hardworking.",
    answer: "and",
  },
  {
    question:
      "Not only did she finish the project on time, ___ she also improved its quality.",
    answer: "but",
  },
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState("");

  const checkAnswer = () => {
    if (
      userAnswer.trim().toLowerCase() ===
      questions[currentIndex].answer.toLowerCase()
    ) {
      setFeedback("✅ Correct!");
    } else {
      setFeedback("❌ Incorrect!");
    }
  };

  const nextQuestion = () => {
    setUserAnswer("");
    setFeedback("");
    setCurrentIndex((prev) => (prev + 1) % questions.length);
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        padding: "20px",
        fontFamily: "Arial",
        border: "1px solid #ccc",
        borderRadius: "8px",
      }}
    >
      <h2>B2 Grammar Practice</h2>
      <p>
        <strong>Complete the sentence:</strong>
      </p>

      <h3>{questions[currentIndex].question}</h3>

      <input
        type="text"
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        placeholder="Type your answer"
        style={{
          width: "100%",
          padding: "10px",
          marginTop: "10px",
        }}
      />

      <button
        onClick={checkAnswer}
        style={{
          marginTop: "15px",
          padding: "10px",
          width: "100%",
          cursor: "pointer",
        }}
      >
        Check Answer
      </button>

      {feedback && (
        <p style={{ marginTop: "15px", fontSize: "18px" }}>{feedback}</p>
      )}

      {feedback && (
        <button
          onClick={nextQuestion}
          style={{
            marginTop: "10px",
            padding: "10px",
            width: "100%",
            cursor: "pointer",
          }}
        >
          Next Question
        </button>
      )}
    </div>
  );
}
