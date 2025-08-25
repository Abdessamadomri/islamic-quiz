import React, { useEffect } from 'react';
import Quiz from './components/Quiz';
import './styles/quiz.css';

function App() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://kit.fontawesome.com/a076d05399.js';
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="App">
      <Quiz />
    </div>
  );
}

export default App;