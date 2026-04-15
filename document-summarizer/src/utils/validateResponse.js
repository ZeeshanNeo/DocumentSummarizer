export const validateResponse = (content) => {
  console.log('Validation: Starting validation');
  
  try {
    const jsonStr = content.trim();
    const json = JSON.parse(jsonStr);
    
    const required = ['summary', 'key_points', 'sentiment'];
    const missing = required.filter(field => !(field in json));
    if (missing.length > 0) {
      throw new Error(`Missing fields: ${missing.join(', ')}`);
    }
    
    if (typeof json.summary !== 'string' || json.summary.trim() === '') {
      throw new Error('summary must be a non-empty string');
    }
    
    if (!Array.isArray(json.key_points)) {
      throw new Error('key_points must be an array');
    }
    
    const validSentiments = ['positive', 'neutral', 'negative'];
    if (!validSentiments.includes(json.sentiment)) {
      throw new Error(`sentiment must be one of: ${validSentiments.join(', ')}`);
    }
    
    console.log('Validation: Success');
    return {
      isValid: true,
      data: {
        summary: json.summary.trim(),
        keyPoints: json.key_points.map(kp => kp.toString().trim()),
        sentiment: json.sentiment
      }
    };
  } catch (error) {
    console.error('Validation: Failed', error.message);
    return {
      isValid: false,
      error: error.message
    };
  }
};