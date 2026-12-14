# Deploy PrepAI on Render

The root `render.yaml` deploys both the Vite frontend (`prepai-web`) and the Express backend (`prepai-api`) as one Render Blueprint. It wires the generated service URLs into the frontend API URL, backend CORS origin, and reCAPTCHA hostname.

## Create the Render services

1. Open the Render Dashboard, choose **Blueprints ? New Blueprint Instance**, and connect `https://github.com/majorproject26-tiu/finalyearproject` on the `main` branch. Render reads `render.yaml` and shows the two services for review.
2. Enter these values when Render prompts for them:
   - `MONGODB_URI`: the MongoDB Atlas application connection string. Rotate the database user's password first because the previous local credential was exposed.
   - `RECAPTCHA_SECRET_KEY`: the secret for the reCAPTCHA site key below.
   - `GEMINI_API_KEY`: the server-side Google AI Studio key.
   - `VITE_RECAPTCHA_SITE_KEY`: the public reCAPTCHA site key configured for the live site.
3. In MongoDB Atlas Network Access, allow the `prepai-api` service's outbound IP ranges from its Render service details. Use Render's current ranges for the service region instead of allowing every IP.
4. Apply the Blueprint and wait for both services to deploy. Render generates `JWT_SECRET` automatically. The backend health endpoint is `/api/health`; the frontend is served from the `prepai-web` URL.

## reCAPTCHA setup

Configure the Google reCAPTCHA keys to allow the `prepai-web` hostname Render assigns. The Blueprint passes that hostname to the backend automatically. If you later add a custom domain, add it to the reCAPTCHA key and update the backend expected hostname.

Keep all secret values in Render's environment settings. Do not commit `.env` files or put private keys in `VITE_*` variables. `VITE_RECAPTCHA_SITE_KEY` is public by design.