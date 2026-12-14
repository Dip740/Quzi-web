import { Link, useNavigate } from "react-router-dom";
import {
  Trophy,
  CheckCircle2,
  Target,
  RotateCcw,
  LayoutDashboard,
  Layers,
} from "lucide-react";

function Result() {
  const navigate = useNavigate();

  const savedResult = localStorage.getItem("lastResult");

  if (!savedResult) {
    return (
      <div className="result-page">
        <div className="result-card">
          <Trophy size={60} />

          <h1>No Result Found</h1>

          <p>
            Complete a quiz first to see your result.
          </p>

          <Link
            to="/categories"
            className="primary-button"
          >
            Choose a Quiz
          </Link>
        </div>
      </div>
    );
  }

  const result = JSON.parse(savedResult);

  const getMessage = () => {
    if (result.percentage >= 80) {
      return "Excellent! You're doing amazing! 🎉";
    }

    if (result.percentage >= 60) {
      return "Great job! Keep improving! 👏";
    }

    if (result.percentage >= 40) {
      return "Good effort! You can do even better! 💪";
    }

    return "Keep practicing and try again! 📚";
  };

  const handleTryAgain = () => {
    navigate(
      `/quiz/${encodeURIComponent(result.category)}`
    );
  };

  return (
    <div className="result-page">

      <div className="result-card">

        <div className="result-icon">
          <Trophy size={48} />
        </div>

        <p className="result-label">
          Quiz Completed
        </p>

        <h1>{result.category}</h1>

        <p className="result-message">
          {getMessage()}
        </p>

        <div className="result-score">

          <span>Your Score</span>

          <strong>
            {result.percentage}%
          </strong>

          <p>
            {result.score} out of {result.total} correct
          </p>

        </div>

        <div className="result-stats">

          <div className="result-stat">
            <CheckCircle2 size={25} />

            <span>Correct</span>

            <strong>
              {result.score}
            </strong>
          </div>

          <div className="result-stat">
            <Target size={25} />

            <span>Total</span>

            <strong>
              {result.total}
            </strong>
          </div>

          <div className="result-stat">
            <Trophy size={25} />

            <span>Percentage</span>

            <strong>
              {result.percentage}%
            </strong>
          </div>

        </div>

        <div className="result-actions">

          <button
            type="button"
            onClick={handleTryAgain}
            className="primary-button"
          >
            <RotateCcw size={19} />
            Try Again
          </button>

          <Link
            to="/dashboard"
            className="secondary-button"
          >
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link
            to="/categories"
            className="secondary-button"
          >
            <Layers size={19} />
            More Quizzes
          </Link>

        </div>

        <p className="result-date">
          Completed on {result.date}
        </p>

      </div>

    </div>
  );
}

export default Result;