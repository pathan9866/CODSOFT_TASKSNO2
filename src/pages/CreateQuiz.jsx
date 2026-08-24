import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getCurrentUser,
  getQuizzes,
  saveQuizzes,
} from "../utils/storage";

function CreateQuiz() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [questions, setQuestions] = useState([
    {
      id: Date.now(),
      question: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
    },
  ]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        id: Date.now(),
        question: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
      },
    ]);
  };

  const removeQuestion = (index) => {
    if (questions.length === 1) {
      alert("A quiz must have at least one question.");
      return;
    }

    setQuestions(
      questions.filter((_, i) => i !== index)
    );
  };

  const updateQuestion = (index, value) => {
    const updated = [...questions];

    updated[index].question = value;

    setQuestions(updated);
  };

  const updateOption = (questionIndex, optionIndex, value) => {
    const updated = [...questions];

    updated[questionIndex].options[optionIndex] = value;

    setQuestions(updated);
  };

  const updateCorrectAnswer = (questionIndex, value) => {
    const updated = [...questions];

    updated[questionIndex].correctAnswer =
      Number(value);

    setQuestions(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    if (!title.trim()) {
      alert("Please enter a quiz title.");
      return;
    }

    if (!description.trim()) {
      alert("Please enter a description.");
      return;
    }

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];

      if (!q.question.trim()) {
        alert(`Please enter question ${i + 1}.`);
        return;
      }

      if (q.options.some((option) => !option.trim())) {
        alert(`Please fill all options for question ${i + 1}.`);
        return;
      }
    }

    const newQuiz = {
      id: "quiz_" + Date.now(),
      title: title.trim(),
      description: description.trim(),
      creator: user.name,
      creatorId: user.id,
      questions,
      createdAt: new Date().toISOString(),
    };

    const quizzes = getQuizzes();

    quizzes.push(newQuiz);

    saveQuizzes(quizzes);

    alert("Quiz created successfully! 🎉");

    navigate("/quizzes");
  };

  return (
    <main className="create-page">

      <div className="create-header">
        <p className="section-label">
          QUIZ BUILDER
        </p>

        <h1>Create Your Quiz</h1>

        <p>
          Add questions, options and select the correct answer.
        </p>
      </div>

      <form
        className="quiz-form"
        onSubmit={handleSubmit}
      >

        <div className="form-card">

          <label>Quiz Title</label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Example: Web Development Basics"
          />

          <label>Description</label>

          <textarea
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            placeholder="Describe your quiz..."
            rows="4"
          />

        </div>

        {questions.map((q, questionIndex) => (
          <div
            className="question-card"
            key={q.id}
          >

            <div className="question-header">

              <h2>
                Question {questionIndex + 1}
              </h2>

              <button
                type="button"
                className="remove-button"
                onClick={() =>
                  removeQuestion(questionIndex)
                }
              >
                Remove
              </button>

            </div>

            <label>Question</label>

            <input
              type="text"
              value={q.question}
              onChange={(e) =>
                updateQuestion(
                  questionIndex,
                  e.target.value
                )
              }
              placeholder="Enter your question"
            />

            <label>Options</label>

            {q.options.map((option, optionIndex) => (
              <div
                className="option-row"
                key={optionIndex}
              >

                <input
                  type="radio"
                  name={`correct-${questionIndex}`}
                  checked={
                    q.correctAnswer === optionIndex
                  }
                  onChange={() =>
                    updateCorrectAnswer(
                      questionIndex,
                      optionIndex
                    )
                  }
                />

                <input
                  type="text"
                  value={option}
                  onChange={(e) =>
                    updateOption(
                      questionIndex,
                      optionIndex,
                      e.target.value
                    )
                  }
                  placeholder={`Option ${optionIndex + 1}`}
                />

              </div>
            ))}

            <p className="correct-hint">
              🔘 Select the radio button next to the correct answer.
            </p>

          </div>
        ))}

        <button
          type="button"
          className="add-question-button"
          onClick={addQuestion}
        >
          + Add Another Question
        </button>

        <button
          type="submit"
          className="save-quiz-button"
        >
          🚀 Publish Quiz
        </button>

      </form>

    </main>
  );
}

export default CreateQuiz;