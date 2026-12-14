# Deploy PrepAI

This project uses Vercel for the Vite frontend, Render for the Express API, and MongoDB Atlas for data.

## 1. Publish the source repository

Push the project to a private GitHub repository. Keep `.env` files out of Git; the root `.gitignore` excludes them. Do not commit database credentials, JWT secrets, or API keys.

## 2. Deploy the backend to Render

1. In Render, create a Blueprint and select this repository. Render reads `render.yaml` and creates the `prepai-api` web service.
2. Set the prompted secret values in the Render service environment:
   - `MONGODB_URI`: MongoDB Atlas application connection string. Rotate the database user's password first because the previous local credential was exposed.
   - `CLIENT_ORIGIN`: the exact Vercel site origin, such as `https://your-app.vercel.app` (no trailing slash).
   - `RECAPTCHA_SECRET_KEY`: the reCAPTCHA secret configured for the live domain.
   - `RECAPTCHA_EXPECTED_HOSTNAME`: the live hostname, such as `your-app.vercel.app`.
   - `GEMINI_API_KEY`: the server-side Google AI Studio key.
3. In MongoDB Atlas Network Access, allow the Render service's outbound IP addresses. Use Render's current outbound IP list for the service's region, rather than opening the database to every IP.
4. Wait for Render's `/api/health` check to pass. Copy the service URL, for example `https://prepai-api.onrender.com`.

## 3. Deploy the frontend to Vercel

1. Import the same GitHub repository into Vercel. Use the repository root as the project root, `npm run build` as the build command, and `dist` as the output directory.
2. Add these Vercel environment variables for Production:
   - `VITE_API_URL`: the Render service URL, with no trailing slash.
   - `VITE_RECAPTCHA_SITE_KEY`: the public reCAPTCHA site key configured for the live domain.
3. Deploy the frontend. If the Vercel domain differs from the value used for `CLIENT_ORIGIN` or the reCAPTCHA hostname, update those backend settings and redeploy.
4. Open the Vercel site and verify sign-in, API health, and an AI request.

The Render blueprint generates `JWT_SECRET` automatically. All other private values belong in the hosting provider's environment settings, not in frontend variables or source control.