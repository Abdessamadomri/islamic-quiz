import React from 'react';

const Result = ({ score, total, onRestart, category, level }) => {
  const scores = JSON.parse(localStorage.getItem('quizScores'))?.[`${category}_${level}`] || [];
  const topScores = scores.sort((a, b) => b - a).slice(0, 3); // Top 3 scores

  const categoryName = category === 'hadith' ? 'الحديث' : category === 'sira' ? 'السيرة' : category === 'fiqh' ? 'الفقه' : 'العقيدة';
  const levelName = level === 'easy' ? 'سهل' : level === 'medium' ? 'متوسط' : 'صعب';

  return (
    <div className="fade-in">
      <h1 className="quiz-title">نتيجة المسابقة</h1>
      <p className="score-text">لقد حصلت على {score} من {total} نقاط! ({categoryName} - {levelName})</p>
      {topScores.length > 0 && (
        <div className="leaderboard">
          <h3>أفضل النتائج في {categoryName} ({levelName})</h3>
          <ul>
            {topScores.map((s, index) => (
              <li key={index}>النتيجة {index + 1}: {s} من {total}</li>
            ))}
          </ul>
        </div>
      )}
      <button className="restart-btn" onClick={onRestart}>
        <i className="fas fa-redo"></i> العودة إلى القائمة
      </button>
    </div>
  );
};

export default Result;