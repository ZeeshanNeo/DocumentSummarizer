import React from 'react';

const ResultView = ({ result, error }) => {
  if (!result && !error) {
    return null;
  }

  if (error) {
    return (
      <div className="result-view error">
        <h3>Error</h3>
        <div className="error-message">{error}</div>
      </div>
    );
  }

  const { summary, keyPoints, sentiment } = result;
  
  const sentimentColor = {
    positive: '#4caf50',
    neutral: '#ff9800',
    negative: '#f44336'
  }[sentiment] || '#ff9800';

  return (
    <div className="result-view">
      <h3>Summary</h3>
      <div className="summary">{summary}</div>
      
      <h3>Key Points</h3>
      <ul className="key-points">
        {keyPoints.map((point, index) => (
          <li key={index}>{point}</li>
        ))}
      </ul>
      
      <h3>Sentiment</h3>
      <div 
        className="sentiment-badge"
        style={{ backgroundColor: sentimentColor }}
      >
        {sentiment}
      </div>
    </div>
  );
};

export default ResultView;