# Deploy PrepAI with Render and Vercel

The Render Blueprint deploys the Express API. Vercel hosts the Vite frontend. The Vercel rewrite configuration supports direct links to React Router pages.

## 1. Deploy the API to Render

1. In Render, create a Blueprint from `https://github.com/majorproject26-tiu/finalyearproject` on `main`. Render reads `render.yaml` and creates the `prepai-api` service.
2. Enter the prompted values:
   - `MONGODB_URI`: MongoDB Atlas application connection string. Rotate the database user's password first because the previous local credential was exposed.
   - `CLIENT_ORIGIN`: use `http://localhost:5173` temporarily; replace it with the Vercel site origin after the frontend deploys.
   - `RECAPTCHA_SECRET_KEY`: the secret for the production reCAPTCHA key.
   - `RECAPTCHA_EXPECTED_HOSTNAME`: use `localhost` temporarily; replace it with the Vercel site's hostname after deployment.
   - `GEMINI_API_KEY`: server-side Google AI Studio key.
3. In MongoDB Atlas Network Access, allow the Render API service's outbound IP ranges from its service details. Use Render's current ranges for its region instead of allowing every IP.
4. Wait for Render to deploy and for `/api/health` to pass. Copy the API service URL.

## 2. Deploy the frontend to Vercel

1. Import `majorproject26-tiu/finalyearproject` into Vercel. Use the repository root, the Vite preset, `npm run build`, and `dist` as the output directory.
2. Set these Production environment variables:
   - `VITE_API_URL`: the Render API URL, with no trailing slash.
   - `VITE_RECAPTCHA_SITE_KEY`: the public reCAPTCHA site key configured for the Vercel hostname.
3. Deploy and copy the Vercel site's origin and hostname.

## 3. Finish the live-domain settings

1. In Render, update `CLIENT_ORIGIN` to the exact Vercel origin (including `https://`, no trailing slash) and `RECAPTCHA_EXPECTED_HOSTNAME` to the Vercel hostname (without `https://`). Save and redeploy the API.
2. Ensure the matching reCAPTCHA site key and secret allow the Vercel hostname.
3. Open the Vercel URL and verify login and an AI request.

Render generates `JWT_SECRET` automatically. Keep all other private values in the Render dashboard, not in Git or Vercel's `VITE_*` variables. `VITE_RECAPTCHA_SITE_KEY` is public by design.