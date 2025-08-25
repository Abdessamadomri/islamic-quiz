import React from 'react';

const Category = ({ onSelect }) => {
  if (typeof onSelect !== 'function') {
    console.error('onSelect prop is not a function:', onSelect);
    return <div>Erreur : onSelect n'est pas défini</div>;
  }

  return (
    <div className="fade-in">
      <h1 className="quiz-title">مسابقة إسلامية</h1>
      <p className="question-text">اختر فئة المسابقة:</p>
      <button className="category-btn" onClick={() => onSelect('hadith')}>
        <i className="fas fa-book"></i> الحديث
      </button>
      <button className="category-btn" onClick={() => onSelect('sira')}>
        <i className="fas fa-star"></i> السيرة
      </button>
      <button className="category-btn" onClick={() => onSelect('fiqh')}>
        <i className="fas fa-balance-scale"></i> الفقه
      </button>
      <button className="category-btn" onClick={() => onSelect('aqida')}>
        <i className="fas fa-heart"></i> العقيدة
      </button>
    </div>
  );
};

export default Category;