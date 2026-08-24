import { Link } from "react-router-dom";
import { getCurrentUser } from "../utils/storage";

function Home() {
  const user = getCurrentUser();

  return (
    <main className="home-page">

      <section className="hero">

        <div className="hero-content">

          <p className="section-label">
            🎯 ONLINE QUIZ PLATFORM
          </p>

          <h1>
            Create. Play.
            <br />
            <span>Challenge Yourself.</span>
          </h1>

          <p className="hero-description">
            Create your own quizzes, challenge your friends,
            test your knowledge and get your results instantly.
          </p>

          <div className="hero-buttons">

            <Link
              to="/quizzes"
              className="primary-button"
            >
              🎮 Take a Quiz
            </Link>

            {user ? (
              <Link
                to="/create-quiz"
                className="secondary-button"
              >
                ✨ Create a Quiz
              </Link>
            ) : (
              <Link
                to="/register"
                className="secondary-button"
              >
                🚀 Get Started
              </Link>
            )}

          </div>

        </div>

      </section>

      <section className="features">

        <div className="feature-card">
          <div className="feature-icon">📝</div>
          <h2>Create Quizzes</h2>
          <p>
            Build your own quizzes with multiple-choice
            questions and correct answers.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🎮</div>
          <h2>Take Quizzes</h2>
          <p>
            Browse available quizzes and test your
            knowledge one question at a time.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🏆</div>
          <h2>Instant Results</h2>
          <p>
            Get your score immediately and review the
            correct answers.
          </p>
        </div>

      </section>

      <section className="how-it-works">

        <p className="section-label">
          HOW IT WORKS
        </p>

        <h2>Quiz in 3 simple steps</h2>

        <div className="steps">

          <div>
            <strong>01</strong>
            <h3>Create</h3>
            <p>Create questions and choose the correct answers.</p>
          </div>

          <div>
            <strong>02</strong>
            <h3>Play</h3>
            <p>Select a quiz and answer the questions.</p>
          </div>

          <div>
            <strong>03</strong>
            <h3>Score</h3>
            <p>Submit your answers and see your result.</p>
          </div>

        </div>

      </section>

    </main>
  );
}

export default Home;