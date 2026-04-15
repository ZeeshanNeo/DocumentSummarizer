import React, { useState, useEffect } from 'react';
import Summarizer from './components/Summarizer';
import ResultView from './components/ResultView';
import './App.css';

function App() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    console.log('App: Component mounted');
    const openaiKey = process.env.REACT_APP_OPENAI_API_KEY || '';
    const togetherKey = process.env.REACT_APP_TOGETHER_API_KEY || '';
    const hfKey = process.env.REACT_APP_HF_API_KEY || '';
    
    // Use the first available key
    const key = openaiKey || togetherKey || hfKey;
    setApiKey(key);
    
    if (!openaiKey && !togetherKey && !hfKey) {
      console.warn('App: No API keys found. Using free Hugging Face API (rate limited).');
      setError('Info: Using free Hugging Face API (rate limited). For better results, add an API key.');
    } else if (openaiKey) {
      console.log('App: OpenAI API key loaded');
    } else if (togetherKey) {
      console.log('App: Together AI API key loaded (free tier)');
    } else if (hfKey) {
      console.log('App: Hugging Face API key loaded');
    }
  }, []);

  const handleResult = (data) => {
    console.log('App: New result received', data);
    setResult(data);
    setError('');
  };

  const handleError = (message) => {
    console.error('App: Error occurred', message);
    setError(message);
  };

  const clearAll = () => {
    console.log('App: Clearing all data');
    setResult(null);
    setError('');
  };

  return (
    <div className="app">
      <header className="header">
        <h1>AI Document Summarizer</h1>
        <p>Paste text or upload a document to get an AI-powered summary</p>
      </header>

      <main className="main-content">
        <div className="input-container">
          <Summarizer 
            onResult={handleResult}
            onError={handleError}
            apiKey={apiKey}
          />
        </div>

        <div className="output-container">
          <ResultView result={result} error={error} />
        </div>

        {(result || error) && (
          <div className="controls">
            <button onClick={clearAll} className="clear-btn">
              Clear Results
            </button>
          </div>
        )}
      </main>

      <footer className="footer">
        <div className="status">
          {process.env.REACT_APP_OPENAI_API_KEY ? (
            <span className="status-ok">✓ Using OpenAI API</span>
          ) : process.env.REACT_APP_TOGETHER_API_KEY ? (
            <span className="status-ok">✓ Using Together AI (Free Tier)</span>
          ) : process.env.REACT_APP_HF_API_KEY ? (
            <span className="status-ok">✓ Using Hugging Face API</span>
          ) : (
            <span className="status-ok">✓ Using Mock AI (Free - No API Key Required)</span>
          )}
        </div>
        <p>Built with React & AI APIs (OpenAI/Together AI/Hugging Face/Mock AI)</p>
      </footer>
    </div>
  );
}

export default App;
