import { Link } from "react-router-dom";
import { getQuizzes, getCurrentUser } from "../utils/storage";

function Quizzes() {
  const quizzes = getQuizzes();
  const user = getCurrentUser();

  return (
    <main className="quiz-page">

      <div className="page-header">
        <div>
          <p className="section-label">EXPLORE</p>
          <h1>Available Quizzes</h1>
          <p>
            Choose a quiz and test your knowledge.
          </p>
        </div>

        {user && (
          <Link to="/create-quiz" className="primary-button">
            + Create Quiz
          </Link>
        )}
      </div>

      <div className="quiz-grid">

        {quizzes.length === 0 ? (
          <div className="empty-state">
            <h2>No quizzes available</h2>
            <p>Create the first quiz!</p>
          </div>
        ) : (
          quizzes.map((quiz) => (
            <div className="quiz-card" key={quiz.id}>

              <div className="quiz-icon">
                🧠
              </div>

              <h2>{quiz.title}</h2>

              <p>
                {quiz.description}
              </p>

              <div className="quiz-info">
                <span>
                  📝 {quiz.questions.length} Questions
                </span>

                <span>
                  👤 {quiz.creator}
                </span>
              </div>

              <Link
                to={`/quiz/${quiz.id}`}
                className="quiz-start-button"
              >
                Start Quiz →
              </Link>

            </div>
          ))
        )}

      </div>

    </main>
  );
}

export default Quizzes;