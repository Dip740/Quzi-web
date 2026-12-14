import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Mail,
  Trophy,
  Target,
  Award,
  ArrowLeft,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Profile() {
  const { user } = useAuth();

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

  return (
    <div className="app-layout">

      <Navbar />

      <Sidebar
        isOpen={false}
        onClose={() => {}}
      />

      <main className="main-content">

        <div className="page-header">

          <div className="page-header-icon">
            <User size={30} />
          </div>

          <div>
            <h1>My Profile</h1>

            <p>
              View your account and quiz performance.
            </p>
          </div>

        </div>

        <div className="back-link-wrapper">
          <Link to="/dashboard" className="back-link">
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>
        </div>

        <div className="profile-grid">

          <div className="profile-card">

            <div className="profile-avatar">
              <User size={42} />
            </div>

            <h2>{user?.name || "Quiz User"}</h2>

            <div className="profile-email">
              <Mail size={18} />
              <span>{user?.email || "No email available"}</span>
            </div>

          </div>

          <div className="profile-stats">

            <div className="profile-stat-card">
              <Trophy size={25} />

              <span>Quizzes Completed</span>

              <strong>{totalQuizzes}</strong>
            </div>

            <div className="profile-stat-card">
              <Target size={25} />

              <span>Questions Answered</span>

              <strong>{totalQuestions}</strong>
            </div>

            <div className="profile-stat-card">
              <Award size={25} />

              <span>Average Score</span>

              <strong>{averageScore}%</strong>
            </div>

            <div className="profile-stat-card">
              <Trophy size={25} />

              <span>Best Score</span>

              <strong>{bestScore}%</strong>
            </div>

          </div>

        </div>

        <section className="dashboard-section">

          <div className="section-header">
            <div>
              <h2>Quiz History</h2>

              <p>
                Your complete quiz performance history.
              </p>
            </div>
          </div>

          {history.length === 0 ? (
            <div className="empty-history">

              <Trophy size={40} />

              <h3>No quiz history yet</h3>

              <p>
                Complete a quiz to build your history.
              </p>

              <Link
                to="/categories"
                className="primary-button"
              >
                Explore Quizzes
              </Link>

            </div>
          ) : (
            <div className="history-list">

              {history.map((quiz, index) => (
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

export default Profile;