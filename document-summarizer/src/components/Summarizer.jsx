import React, { useState } from 'react';
import { summarizeText } from '../services/aiService';
import { validateResponse } from '../utils/validateResponse';
import { generateFallback } from '../utils/fallback';

const Summarizer = ({ onResult, onError, apiKey }) => {
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleTextChange = (e) => {
    setText(e.target.value);
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    
    if (selectedFile.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (event) => {
        setText(event.target.result);
      };
      reader.readAsText(selectedFile);
    } else if (selectedFile.type === 'application/pdf') {
      setText(`[PDF file: ${selectedFile.name}] - Please paste text manually or use .txt file`);
    } else {
      setText(`[Unsupported file: ${selectedFile.name}] - Please use .txt or paste text manually`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!text.trim()) {
      onError('Please enter text or upload a file');
      return;
    }

    if (!apiKey) {
      onError('API key is not configured');
      return;
    }

    setIsLoading(true);
    console.log('Summarizer: Starting summarization');

    try {
      const aiResponse = await summarizeText(text, apiKey);
      const validation = validateResponse(aiResponse);

      if (validation.isValid) {
        onResult(validation.data);
      } else {
        console.warn('Summarizer: AI response invalid, using fallback');
        const fallback = generateFallback(text);
        onResult(fallback);
      }
    } catch (error) {
      console.error('Summarizer: Error during summarization', error);
      const fallback = generateFallback(text);
      onResult(fallback);
      onError(`AI service error: ${error.message}. Using fallback summary.`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setText('');
    setFile(null);
  };

  return (
    <div className="summarizer">
      <form onSubmit={handleSubmit}>
        <div className="input-section">
          <label htmlFor="text-input">Paste your text:</label>
          <textarea
            id="text-input"
            value={text}
            onChange={handleTextChange}
            placeholder="Paste your document text here..."
            rows={10}
            disabled={isLoading}
          />
        </div>

        <div className="file-section">
          <label htmlFor="file-upload">Or upload a file:</label>
          <input
            id="file-upload"
            type="file"
            accept=".txt,.pdf"
            onChange={handleFileChange}
            disabled={isLoading}
          />
          {file && (
            <div className="file-info">
              Selected: {file.name} ({file.type})
            </div>
          )}
        </div>

        <div className="button-group">
          <button 
            type="submit" 
            disabled={isLoading || !text.trim()}
            className="summarize-btn"
          >
            {isLoading ? 'Summarizing...' : 'Summarize'}
          </button>
          <button 
            type="button" 
            onClick={handleReset}
            disabled={isLoading}
            className="reset-btn"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default Summarizer;