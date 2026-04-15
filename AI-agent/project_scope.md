
Acceptance Criteria -

Build a React JS (only JS, no TS) AI-powered Document Summarizer.
No backend allowed.

Users can:
- Paste text OR upload document (.txt/.pdf optional parsed as text)
- Click "Summarize"
- View structured summary


Core Requirements:

1) AI Integration:
- Use LLM API (OpenAI or similar via fetch)
- Handle API key via env/config (no hardcoding)
- Async API handling

2) Structured Prompt (STRICT):
Use consistent prompt format:

SYSTEM:
"You are a precise document summarizer."

USER:
"Summarize the following text.

Return JSON:
{
  summary: string (max 150 words),
  key_points: string[],
  sentiment: positive | neutral | negative
}

Text:
<INPUT_TEXT>"

---

3) Output Validation:
- Parse response as JSON
- Validate:
  - summary exists
  - key_points is array
  - sentiment is valid enum
- If invalid → trigger fallback

---

4) Error Handling:
- Handle:
  - API failure
  - Timeout
  - Invalid response
  - Empty input
- Show user-friendly error message

---

5) Fallback Response:
- If AI fails:
  - Return basic summary:
    - First N lines of text
    - Default sentiment = "neutral"

---

6) Logging:
- Log:
  - request start/end
  - API errors
  - validation failures
- Use simple console logging (no external libs)

---

7) UI Requirements:
- Input:
  - Textarea (paste text)
  - File upload (optional)
- Buttons:
  - Summarize
  - Reset
- Output:
  - Summary
  - Key Points (list)
  - Sentiment

---

Architecture (Frontend Only):
- components/
  - Summarizer.jsx
  - ResultView.jsx
- services/
  - aiService.js (API call)
- utils/
  - validateResponse.js
  - fallback.js

---

Constraints (STRICT):
- React JS only (no TypeScript)
- No backend
- Minimal tokens
- No over-explanation
- Modular code only
- No unnecessary UI complexity
- No external state libraries

---

Execution Flow:
1. Get input text/documents
2. Call LLM API with structured prompt
3. Parse + validate response
4. If valid → render
5. If invalid/error → fallback
6. Log events

---


Output_Format:
Files:
<file-wise minimal code snippets>

---

Input:
<user interaction / UI trigger>