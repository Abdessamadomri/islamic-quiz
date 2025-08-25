import React from 'react';

const Level = ({ onSelect }) => {
  if (typeof onSelect !== 'function') {
    console.error('onSelect prop is not a function:', onSelect);
    return <div>Erreur : onSelect n'est pas défini</div>;
  }

  return (
    <div className="fade-in">
      <h1 className="quiz-title">مسابقة إسلامية</h1>
      <p className="question-text">اختر مستوى الصعوبة:</p>
      <button className="level-btn" onClick={() => onSelect('easy')}>
        <i className="fas fa-star"></i> سهل
      </button>
      <button className="level-btn" onClick={() => onSelect('medium')}>
        <i className="fas fa-star"></i><i className="fas fa-star"></i> متوسط
      </button>
      <button className="level-btn" onClick={() => onSelect('hard')}>
        <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i> صعب
      </button>
    </div>
  );
};

export default Level;