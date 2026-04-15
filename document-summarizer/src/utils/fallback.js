export const generateFallback = (text) => {
  console.log('Fallback: Generating fallback summary');
  
  const lines = text.split('\n').filter(line => line.trim() !== '');
  const firstLines = lines.slice(0, 3).join(' ');
  
  const summary = firstLines.length > 0 
    ? `${firstLines.substring(0, 200)}...`
    : 'No content to summarize';
  
  const wordCount = text.split(/\s+/).length;
  const keyPoints = [
    `Document contains approximately ${wordCount} words`,
    `First lines: "${firstLines.substring(0, 50)}..."`,
    'AI service unavailable, using basic extraction'
  ];
  
  return {
    summary,
    keyPoints,
    sentiment: 'neutral'
  };
};