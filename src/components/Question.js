import React, { useEffect, useState } from 'react';

const Question = ({ questionData, onAnswer, onNext, selectedOption }) => {
  const [timeLeft, setTimeLeft] = useState(30); // 20 secondes par question

  useEffect(() => {
    if (selectedOption !== null) {
      const timer = setTimeout(() => {
        onNext();
      }, 1000); // Délai de 1 seconde après sélection
      return () => clearTimeout(timer);
    }
  }, [selectedOption, onNext]);

  useEffect(() => {
    if (timeLeft <= 0) {
      onNext(); // Passe à la question suivante si le temps est écoulé
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onNext]);

  return (
    <div className="fade-in">
      <div className="timer-bar">
        <div className="timer-progress" style={{ width: `${(timeLeft / 30) * 100}%` }}></div>
      </div>
      <h2 className="question-text">{questionData.question}</h2>
      <p className="timer-text">الوقت المتبقي: {timeLeft} ثانية</p>
      <div>
        {questionData.options.map((option, index) => (
          <button
            key={index}
            className={`option-btn ${
              selectedOption === option
                ? option === questionData.answer
                  ? 'correct'
                  : 'incorrect'
                : ''
            }`}
            onClick={() => onAnswer(option)}
            disabled={selectedOption !== null || timeLeft <= 0}
          >
            <i
              className={`fas ${
                selectedOption === option
                  ? option === questionData.answer
                    ? 'fa-check-circle'
                    : 'fa-times-circle'
                  : 'fa-circle'
              }`}
            ></i>{' '}
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Question;