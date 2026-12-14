import { Link } from "react-router-dom";
import { ArrowLeft, Layers } from "lucide-react";

import { quizData } from "../data/questions";
import QuizCard from "../components/QuizCard";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Categories() {
  const categories = Object.keys(quizData);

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
            <Layers size={30} />
          </div>

          <div>
            <h1>Quiz Categories</h1>

            <p>
              Choose a category and challenge your knowledge.
            </p>
          </div>

        </div>

        <div className="back-link-wrapper">
          <Link to="/dashboard" className="back-link">
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>
        </div>

        <div className="quiz-grid categories-grid">

          {categories.map((category) => (
            <QuizCard
              key={category}
              category={category}
              questionCount={quizData[category].length}
            />
          ))}

        </div>

      </main>

    </div>
  );
}

export default Categories;