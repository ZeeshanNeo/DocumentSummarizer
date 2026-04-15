# AI Document Summarizer

A React-based AI-powered document summarizer that works without any API keys by default.

## Features

- **No API Key Required**: Uses mock AI that simulates GPT-3.5 responses
- **Multiple API Support**: OpenAI, Together AI, Hugging Face, and Mock AI
- **Text Input**: Paste any document text
- **File Upload**: Upload .txt files (PDF support via manual text paste)
- **Structured Output**: Summary, key points, and sentiment analysis
- **Fallback System**: Graceful degradation when APIs are unavailable
- **Responsive UI**: Clean, modern interface with gradient design

## Getting Started

### Installation

```bash
cd document-summarizer
npm install
npm start
```

The app will run at http://localhost:3000

### Configuration

Copy `.env.example` to `.env` and add your API keys (optional):

```bash
# For OpenAI (optional)
REACT_APP_OPENAI_API_KEY=your_openai_key_here

# For Together AI (optional - free tier)
REACT_APP_TOGETHER_API_KEY=your_together_key_here

# For Hugging Face (optional)
REACT_APP_HF_API_KEY=your_huggingface_key_here
```

**No API key is required** - the app works out-of-the-box with mock AI.

## How It Works

1. **Input**: User pastes text or uploads a file
2. **AI Processing**: 
   - First tries OpenAI if API key is provided
   - Falls back to mock AI (free, no API key required)
   - Optionally uses Hugging Face or Together AI
3. **Response Validation**: Parses and validates JSON response
4. **Output**: Displays structured summary, key points, and sentiment

## API Priority

The app tries APIs in this order:

1. **OpenAI GPT-3.5** (if `REACT_APP_OPENAI_API_KEY` is set)
2. **Mock AI** (always available, simulates GPT-3.5 responses)
3. **Hugging Face BART** (if `REACT_APP_HF_API_KEY` is set)
4. **Local Fallback** (basic text extraction if all else fails)

## Project Structure

```
src/
├── components/
│   ├── Summarizer.jsx    # Input handling and file upload
│   └── ResultView.jsx    # Display summary results
├── services/
│   └── aiService.js      # AI API integration with fallbacks
├── utils/
│   ├── validateResponse.js # JSON validation
│   └── fallback.js       # Local fallback generation
├── App.js                # Main application component
└── App.css               # Styling
```

## Free API Key Option

The app includes a **mock AI service** that generates realistic summaries without any API calls. This ensures the app works immediately after cloning.

If you want to use real AI APIs:

1. **OpenAI**: Get a key from https://platform.openai.com/api-keys
2. **Together AI**: Free tier available at https://together.ai
3. **Hugging Face**: Free tier available at https://huggingface.co

## Development

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## Technologies Used

- React 18
- CSS3 (Flexbox, Grid, CSS Variables)
- Fetch API for HTTP requests
- FileReader API for file uploads
- Environment variables for configuration

## License

MIT
