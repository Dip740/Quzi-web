import { CheckCircle2, Circle } from "lucide-react";

function Question({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswer,
}) {
  const progress = (questionNumber / totalQuestions) * 100;

  return (
    <div className="question-card">

      <div className="question-header">
        <span>
          Question {questionNumber} of {totalQuestions}
        </span>

        <span className="question-count">
          {Math.round(progress)}%
        </span>
      </div>

      <div className="question-progress">
        <div
          className="question-progress-bar"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <h2 className="question-title">
        {question.question}
      </h2>

      <div className="options-list">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === option;

          return (
            <button
              key={index}
              type="button"
              className={`option-button ${
                isSelected ? "selected" : ""
              }`}
              onClick={() => onAnswer(option)}
            >
              <span className="option-letter">
                {String.fromCharCode(65 + index)}
              </span>

              <span className="option-text">
                {option}
              </span>

              <span className="option-icon">
                {isSelected ? (
                  <CheckCircle2 size={22} />
                ) : (
                  <Circle size={22} />
                )}
              </span>
            </button>
          );
        })}
      </div>

    </div>
  );
}

export default Question;