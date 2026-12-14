# PrepAI Backend

Express and MongoDB backend for PrepAI. It includes user registration and login with bcrypt password hashing and JWTs, Google reCAPTCHA v3 verification, rate-limited authenticated AI routes, and MongoDB interview reports.

AI requests use Google’s official `@google/genai` JavaScript SDK and the Gemini Developer API from Google AI Studio. The configured default is the stable `gemini-3.8-flash` model. The server reads its key from `GEMINI_API_KEY`; do not expose this key in the frontend or commit it.

See [README-SETUP.md](./README-SETUP.md) for environment setup, routes, and test instructions.
