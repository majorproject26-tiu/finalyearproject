# PrepAI backend setup

1. Install Node.js 20 or newer.
2. In this folder run `npm install`.
3. Keep your existing `.env` file and add `GEMINI_API_KEY` with the API key created in Google AI Studio. Set `GEMINI_MODEL=gemini-3.8-flash` (the default is the same).
4. Keep the existing MongoDB URI, JWT secret, reCAPTCHA secret and `CLIENT_ORIGIN` values in this backend `.env` file. Never put the Gemini key in the frontend `.env` or commit it.
5. Run `npm run dev` in `PrepAI_Backend`.
6. In a second terminal, run `npm run dev` from the project root.

The backend uses the official `@google/genai` SDK and Gemini Developer API. It requires a signed-in user for AI routes. It provides AI interview questions and scoring, PDF resume analysis, resume text improvement, generated and graded challenges, and question-bank generation. Interview reports continue to be saved to MongoDB and are used by Dashboard and Analytics.

## Routes

- `POST /api/auth/register` and `POST /api/auth/login`
- `POST /api/ai/interviews/questions`
- `POST /api/ai/interviews/evaluate`
- `GET /api/ai/interviews/reports`
- `POST /api/ai/resumes/analyze`
- `POST /api/ai/resumes/improve`
- `POST /api/ai/challenges/generate`
- `POST /api/ai/challenges/evaluate`
- `POST /api/ai/questions/generate`

AI routes require `Authorization: Bearer <JWT>`. Resume analysis accepts a PDF as a base64 data URL; it is passed to Gemini for document understanding. The API key is only read by the backend from `GEMINI_API_KEY`.

Run the backend route tests with `npm test`. They use a mocked Gemini client and do not call or consume Gemini API quota.
