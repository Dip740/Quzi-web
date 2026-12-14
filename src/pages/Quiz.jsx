import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
} from "lucide-react";

import { quizData } from "../data/questions";
import Question from "../components/Question";

function Quiz() {
  const { category } = useParams();
  const navigate = useNavigate();

  const decodedCategory = decodeURIComponent(category || "");

  const questions = quizData[decodedCategory] || [];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(300);

  const handleAnswer = (answer) => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentQuestion]: answer,
    }));
  };

  const finishQuiz = () => {
    let score = 0;

    questions.forEach((question, index) => {
      if (answers[index] === question.answer) {
        score++;
      }
    });

    const result = {
      category: decodedCategory,
      score,
      total: questions.length,
      percentage:
        questions.length > 0
          ? Math.round((score / questions.length) * 100)
          : 0,
      date: new Date().toLocaleString(),
    };

    const oldHistory = JSON.parse(
      localStorage.getItem("quizHistory") || "[]"
    );

    localStorage.setItem(
      "quizHistory",
      JSON.stringify([result, ...oldHistory])
    );

    localStorage.setItem("lastResult", JSON.stringify(result));

    navigate("/result");
  };

  useEffect(() => {
    if (questions.length === 0) {
      return;
    }

    if (timeLeft <= 0) {
      finishQuiz();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((previousTime) => previousTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, questions.length]);

  if (questions.length === 0) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <h2>Quiz Not Found</h2>
          <p>
            We couldn't find this quiz category.
          </p>

          <button
            onClick={() => navigate("/categories")}
            className="primary-button"
          >
            Back to Categories
          </button>
        </div>
      </div>
    );
  }

  const currentQuestionData = questions[currentQuestion];

  const selectedAnswer = answers[currentQuestion];

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const formattedTime = `${String(minutes).padStart(
    2,
    "0"
  )}:${String(seconds).padStart(2, "0")}`;

  const goNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
    } else {
      finishQuiz();
    }
  };

  const goPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
    }
  };

  return (
    <div className="quiz-page">

      <div className="quiz-topbar">
        <div>
          <p className="quiz-category">
            {decodedCategory}
          </p>

          <h1>Quiz</h1>
        </div>

        <div className="quiz-timer">
          <Clock size={20} />

          <span>{formattedTime}</span>
        </div>
      </div>

      <div className="quiz-container">

        <Question
          question={currentQuestionData}
          questionNumber={currentQuestion + 1}
          totalQuestions={questions.length}
          selectedAnswer={selectedAnswer}
          onAnswer={handleAnswer}
        />

        <div className="question-navigation">

          <button
            type="button"
            className="secondary-button"
            onClick={goPrevious}
            disabled={currentQuestion === 0}
          >
            <ChevronLeft size={20} />
            Previous
          </button>

          <div className="question-numbers">
            {questions.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`question-number ${
                  currentQuestion === index
                    ? "active"
                    : ""
                } ${
                  answers[index]
                    ? "answered"
                    : ""
                }`}
                onClick={() => setCurrentQuestion(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="primary-button"
            onClick={goNext}
          >
            {currentQuestion === questions.length - 1
              ? "Finish Quiz"
              : "Next"}

            {currentQuestion === questions.length - 1 ? (
              <CheckCircle size={20} />
            ) : (
              <ChevronRight size={20} />
            )}
          </button>

        </div>

      </div>

    </div>
  );
}

export default Quiz;