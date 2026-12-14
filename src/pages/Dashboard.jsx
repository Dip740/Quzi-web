import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Trophy,
  Target,
  Award,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { quizData } from "../data/questions";
import QuizCard from "../components/QuizCard";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  const { user } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = JSON.parse(
      localStorage.getItem("quizHistory") || "[]"
    );

    setHistory(savedHistory);
  }, []);

  const totalQuizzes = history.length;

  const totalQuestions = history.reduce(
    (total, quiz) => total + quiz.total,
    0
  );

  const totalCorrect = history.reduce(
    (total, quiz) => total + quiz.score,
    0
  );

  const averageScore =
    totalQuizzes > 0
      ? Math.round(
          history.reduce(
            (total, quiz) => total + quiz.percentage,
            0
          ) / totalQuizzes
        )
      : 0;

  const bestScore =
    totalQuizzes > 0
      ? Math.max(
          ...history.map((quiz) => quiz.percentage)
        )
      : 0;

  const categories = Object.keys(quizData);

  return (
    <div className="app-layout">

      <Navbar />

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-content">

        <div className="dashboard-header">

          <div>
            <p className="welcome-text">
              Welcome back 👋
            </p>

            <h1>
              {user?.name || "Quiz Master"}
            </h1>

            <p className="dashboard-subtitle">
              Ready to test your knowledge today?
            </p>
          </div>

          <Link
            to="/categories"
            className="primary-button"
          >
            Explore Quizzes
            <ArrowRight size={20} />
          </Link>

        </div>

        <div className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon">
              <Trophy size={24} />
            </div>

            <div>
              <span>Total Quizzes</span>
              <strong>{totalQuizzes}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Target size={24} />
            </div>

            <div>
              <span>Questions Answered</span>
              <strong>{totalQuestions}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <TrendingUp size={24} />
            </div>

            <div>
              <span>Average Score</span>
              <strong>{averageScore}%</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Award size={24} />
            </div>

            <div>
              <span>Best Score</span>
              <strong>{bestScore}%</strong>
            </div>
          </div>

        </div>

        <section className="dashboard-section">

          <div className="section-header">
            <div>
              <h2>Choose a Quiz</h2>
              <p>
                Select a category and start testing yourself.
              </p>
            </div>

            <Link to="/categories">
              View All
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="quiz-grid">
            {categories.map((category) => (
              <QuizCard
                key={category}
                category={category}
                questionCount={quizData[category].length}
              />
            ))}
          </div>

        </section>

        <section className="dashboard-section">

          <div className="section-header">
            <div>
              <h2>Recent Quiz History</h2>
              <p>
                Check your latest quiz performance.
              </p>
            </div>

            <Link to="/result">
              View Results
              <ArrowRight size={17} />
            </Link>
          </div>

          {history.length === 0 ? (
            <div className="empty-history">
              <Trophy size={40} />

              <h3>No quiz attempts yet</h3>

              <p>
                Complete your first quiz to see your
                results here.
              </p>

              <Link
                to="/categories"
                className="primary-button"
              >
                Start Your First Quiz
              </Link>
            </div>
          ) : (
            <div className="history-list">

              {history.slice(0, 5).map((quiz, index) => (
                <div
                  className="history-item"
                  key={`${quiz.category}-${index}`}
                >

                  <div>
                    <h3>{quiz.category}</h3>
                    <p>{quiz.date}</p>
                  </div>

                  <div className="history-score">
                    <strong>
                      {quiz.score}/{quiz.total}
                    </strong>

                    <span>
                      {quiz.percentage}%
                    </span>
                  </div>

                </div>
              ))}

            </div>
          )}

        </section>

      </main>

    </div>
  );
}

export default Dashboard;