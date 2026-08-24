import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getQuizzes } from "../utils/storage";

function TakeQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();

  const quizzes = getQuizzes();

  const quiz = quizzes.find(
    (item) => item.id === id
  );

  const [currentQuestion, setCurrentQuestion] =
    useState(0);

  const [answers, setAnswers] = useState({});

  if (!quiz) {
    return (
      <main className="page">
        <h1>Quiz Not Found</h1>
        <p>This quiz does not exist.</p>
      </main>
    );
  }

  const question =
    quiz.questions[currentQuestion];

  const selectedAnswer =
    answers[question.id];

  const handleAnswer = (optionIndex) => {
    setAnswers({
      ...answers,
      [question.id]: optionIndex,
    });
  };

  const handleNext = () => {
    if (selectedAnswer === undefined) {
      alert("Please select an answer.");
      return;
    }

    if (
      currentQuestion <
      quiz.questions.length - 1
    ) {
      setCurrentQuestion(
        currentQuestion + 1
      );
    } else {
      let score = 0;

      quiz.questions.forEach((q) => {
        if (
          answers[q.id] === q.correctAnswer
        ) {
          score++;
        }
      });

      if (
        answers[question.id] ===
        question.correctAnswer
      ) {
        score++;
      }

      const result = {
        quizId: quiz.id,
        quizTitle: quiz.title,
        score,
        total: quiz.questions.length,
        answers,
        questions: quiz.questions,
      };

      sessionStorage.setItem(
        "quiz_result",
        JSON.stringify(result)
      );

      navigate(`/results/${quiz.id}`);
    }
  };

  const progress =
    ((currentQuestion + 1) /
      quiz.questions.length) *
    100;

  return (
    <main className="take-page">

      <div className="take-container">

        <div className="quiz-top">

          <div>
            <p className="section-label">
              TAKING QUIZ
            </p>

            <h1>{quiz.title}</h1>
          </div>

          <span>
            {currentQuestion + 1} /{" "}
            {quiz.questions.length}
          </span>

        </div>

        <div className="progress-bar">
          <div
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <div className="question-display">

          <p className="question-number">
            Question {currentQuestion + 1}
          </p>

          <h2>
            {question.question}
          </h2>

          <div className="answer-list">

            {question.options.map(
              (option, index) => (
                <button
                  key={index}
                  className={`answer-option ${
                    selectedAnswer === index
                      ? "selected"
                      : ""
                  }`}
                  onClick={() =>
                    handleAnswer(index)
                  }
                >
                  <span>
                    {String.fromCharCode(
                      65 + index
                    )}
                  </span>

                  {option}
                </button>
              )
            )}

          </div>

          <button
            className="next-button"
            onClick={handleNext}
          >
            {currentQuestion ===
            quiz.questions.length - 1
              ? "Finish Quiz 🏆"
              : "Next Question →"}
          </button>

        </div>

      </div>

    </main>
  );
}

export default TakeQuiz;