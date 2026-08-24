import { Link } from "react-router-dom";

function Results() {
  const savedResult =
    sessionStorage.getItem("quiz_result");

  if (!savedResult) {
    return (
      <main className="page">
        <h1>No Result Found</h1>

        <Link
          to="/quizzes"
          className="primary-button"
        >
          Browse Quizzes
        </Link>
      </main>
    );
  }

  const result = JSON.parse(savedResult);

  const percentage = Math.round(
    (result.score / result.total) * 100
  );

  let message = "Keep practicing! 💪";

  if (percentage >= 80) {
    message = "Excellent work! 🏆";
  } else if (percentage >= 60) {
    message = "Good job! 🎉";
  }

  return (
    <main className="results-page">

      <div className="result-card">

        <div className="result-icon">
          {percentage >= 80 ? "🏆" : "🎯"}
        </div>

        <p className="section-label">
          QUIZ COMPLETED
        </p>

        <h1>{result.quizTitle}</h1>

        <h2>{message}</h2>

        <div className="score-circle">
          <strong>{percentage}%</strong>

          <span>
            {result.score} / {result.total}
          </span>
        </div>

        <p>
          You answered{" "}
          <strong>
            {result.score}
          </strong>{" "}
          out of{" "}
          <strong>
            {result.total}
          </strong>{" "}
          questions correctly.
        </p>

        <div className="result-buttons">

          <Link
            to="/quizzes"
            className="primary-button"
          >
            Browse More Quizzes
          </Link>

          <Link
            to="/"
            className="secondary-button"
          >
            Back Home
          </Link>

        </div>

      </div>

    </main>
  );
}

export default Results;