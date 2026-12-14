import { Link } from "react-router-dom";
import {
  Brain,
  FlaskConical,
  Code2,
  BookOpen,
  Globe,
  ArrowRight,
} from "lucide-react";

function QuizCard({ category, questionCount }) {
  const icons = {
    "General Knowledge": Brain,
    Science: FlaskConical,
    "Computer Science": Code2,
    History: BookOpen,
    Geography: Globe,
  };

  const Icon = icons[category] || Brain;

  return (
    <div className="quiz-card">
      <div className="quiz-card-icon">
        <Icon size={30} />
      </div>

      <div className="quiz-card-content">
        <h3>{category}</h3>

        <p>
          {questionCount} Questions
        </p>
      </div>

      <Link
        to={`/quiz/${encodeURIComponent(category)}`}
        className="quiz-card-button"
      >
        Start Quiz
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}

export default QuizCard;