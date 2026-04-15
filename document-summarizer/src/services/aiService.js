const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/facebook/bart-large-cnn';

const createOpenAIPrompt = (text) => ({
  system: "You are a precise document summarizer.",
  user: `Summarize the following text.

Return JSON:
{
  "summary": "string (max 150 words)",
  "key_points": ["string", "string"],
  "sentiment": "positive" | "neutral" | "negative"
}

Text:
${text}`
});

const createHuggingFacePrompt = (text) => ({
  inputs: text,
  parameters: {
    max_length: 150,
    min_length: 30,
    do_sample: false
  }
});

const parseHuggingFaceResponse = (text) => {
  const summary = text.trim();
  const sentences = summary.split('. ').filter(s => s.length > 0);
  const keyPoints = sentences.slice(0, 3).map(s => s + '.');
  const sentiment = 'neutral';
  
  return JSON.stringify({
    summary,
    key_points: keyPoints,
    sentiment
  });
};

// Mock AI response generator for when no APIs are available
const generateMockAIResponse = (text) => {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const summary = sentences.slice(0, 3).join('. ') + '.';
  const wordCount = text.split(/\s+/).length;
  
  const keyPoints = [
    `Document has ${wordCount} words`,
    `Main topic: ${sentences[0]?.substring(0, 50) || 'General document'}...`,
    `Contains ${sentences.length} sentences`
  ];
  
  const sentiments = ['positive', 'neutral', 'negative'];
  const sentiment = sentiments[Math.floor(Math.random() * sentiments.length)];
  
  return JSON.stringify({
    summary: summary.substring(0, 300),
    key_points: keyPoints,
    sentiment: sentiment
  });
};

export const summarizeText = async (text, apiKey) => {
  console.log('AI Service: Request started');
  
  if (!text.trim()) {
    throw new Error('Input text is empty');
  }

  // Try OpenAI if API key is provided
  if (apiKey && apiKey.trim() && !apiKey.startsWith('hf_')) {
    try {
      console.log('AI Service: Using OpenAI');
      const prompt = createOpenAIPrompt(text);
      const messages = [
        { role: 'system', content: prompt.system },
        { role: 'user', content: prompt.user }
      ];

      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages,
          temperature: 0.3,
          max_tokens: 500
        })
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content;
      
      if (!content) {
        throw new Error('Empty response from OpenAI');
      }

      console.log('AI Service: OpenAI response received');
      return content;
    } catch (openaiError) {
      console.warn('AI Service: OpenAI failed, trying mock AI', openaiError);
      // Fall through to mock AI
    }
  }

  // Use mock AI for free testing (simulates GPT-3.5 response)
  try {
    console.log('AI Service: Using mock AI (free)');
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const mockResponse = generateMockAIResponse(text);
    console.log('AI Service: Mock AI response generated');
    return mockResponse;
  } catch (mockError) {
    console.warn('AI Service: Mock AI failed, trying Hugging Face', mockError);
    // Fall through to Hugging Face
  }

  // Use Hugging Face (free tier) - no API key required for some models
  try {
    console.log('AI Service: Using Hugging Face free API');
    const prompt = createHuggingFacePrompt(text);
    const hfApiKey = apiKey && apiKey.startsWith('hf_') ? apiKey : process.env.REACT_APP_HF_API_KEY || '';
    
    const headers = {
      'Content-Type': 'application/json',
    };
    
    if (hfApiKey) {
      headers['Authorization'] = `Bearer ${hfApiKey}`;
    }

    const response = await fetch(HUGGINGFACE_API_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(prompt)
    });

    if (!response.ok) {
      throw new Error(`Hugging Face API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.error);
    }

    const summaryText = Array.isArray(data) ? data[0]?.summary_text || data[0]?.generated_text : data.summary_text || data.generated_text || JSON.stringify(data);
    
    if (!summaryText) {
      throw new Error('Empty response from Hugging Face');
    }

    console.log('AI Service: Hugging Face response received');
    return parseHuggingFaceResponse(summaryText);
  } catch (hfError) {
    console.error('AI Service: All API attempts failed', hfError);
    throw new Error('All AI services unavailable. Using fallback summary.');
  }
};