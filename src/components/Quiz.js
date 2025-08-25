import React, { useState, useEffect } from 'react';
import Level from './Level';
import Category from './Category';
import Question from './Question';
import Result from './Result';
import '../styles/quiz.css';
import { quizData } from '../data/quizData';

const Quiz = () => {
  const [level, setLevel] = useState(null);
  const [category, setCategory] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => {
    // Initialize localStorage for scores
    const initializeScores = () => {
      const defaultScores = {
        hadith_easy: [], hadith_medium: [], hadith_hard: [],
        sira_easy: [], sira_medium: [], sira_hard: [],
        fiqh_easy: [], fiqh_medium: [], fiqh_hard: [],
        aqida_easy: [], aqida_medium: [], aqida_hard: []
      };
      if (!localStorage.getItem('quizScores')) {
        localStorage.setItem('quizScores', JSON.stringify(defaultScores));
      } else {
        try {
          const scores = JSON.parse(localStorage.getItem('quizScores'));
          // Ensure all keys exist
          Object.keys(defaultScores).forEach(key => {
            if (!scores[key]) {
              scores[key] = [];
            }
          });
          localStorage.setItem('quizScores', JSON.stringify(scores));
        } catch (e) {
          console.error('Failed to parse quizScores, resetting:', e);
          localStorage.setItem('quizScores', JSON.stringify(defaultScores));
        }
      }
    };
    initializeScores();
  }, []);

  const handleLevelSelect = (lvl) => {
    if (['easy', 'medium', 'hard'].includes(lvl)) {
      setLevel(lvl);
      setCategory(null);
      setCurrentQuestion(0);
      setScore(0);
      setShowScore(false);
      setSelectedOption(null);
    } else {
      console.error('Invalid level:', lvl);
    }
  };

  const handleCategorySelect = (cat) => {
    if (['hadith', 'sira', 'fiqh', 'aqida'].includes(cat)) {
      setCategory(cat);
      setCurrentQuestion(0);
      setScore(0);
      setShowScore(false);
      setSelectedOption(null);
    } else {
      console.error('Invalid category:', cat);
    }
  };

  const handleAnswer = (option) => {
    if (!category || !level) {
      console.error('Cannot handle answer: category or level is missing', { category, level });
      return;
    }
    setSelectedOption(option);
    if (option === quizData[category][level][currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (!category || !level) {
      console.error('Cannot proceed to next question: category or level is missing', { category, level });
      return;
    }
    if (currentQuestion + 1 < quizData[category][level].length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      // Save score to localStorage
      try {
        const scores = JSON.parse(localStorage.getItem('quizScores'));
        const key = `${category}_${level}`;
        if (!scores[key]) {
          console.warn(`Key ${key} not found in scores, initializing...`);
          scores[key] = [];
        }
        scores[key].push(score);
        localStorage.setItem('quizScores', JSON.stringify(scores));
        setShowScore(true);
      } catch (e) {
        console.error('Failed to save score:', e);
      }
    }
  };

  const handleRestart = () => {
    setLevel(null);
    setCategory(null);
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedOption(null);
  };

  return (
    <div className="quiz-container">
      {!level ? (
        <Level onSelect={handleLevelSelect} />
      ) : !category ? (
        <Category onSelect={handleCategorySelect} />
      ) : showScore ? (
        <Result score={score} total={quizData[category][level].length} onRestart={handleRestart} category={category} level={level} />
      ) : (
        <Question
          questionData={quizData[category][level][currentQuestion]}
          onAnswer={handleAnswer}
          onNext={handleNextQuestion}
          selectedOption={selectedOption}
        />
      )}
    </div>
  );
};

export default Quiz;