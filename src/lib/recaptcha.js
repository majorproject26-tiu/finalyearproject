let scriptPromise;

function loadRecaptcha(siteKey) {
  if (window.grecaptcha) return Promise.resolve(window.grecaptcha);
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[data-recaptcha-v3]');
    const script = existing || document.createElement("script");

    const onLoad = () => resolve(window.grecaptcha);
    const onError = () => {
      scriptPromise = undefined;
      reject(new Error("Could not load Google reCAPTCHA. Check your connection and try again."));
    };

    script.addEventListener("load", onLoad, { once: true });
    script.addEventListener("error", onError, { once: true });

    if (!existing) {
      script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
      script.async = true;
      script.defer = true;
      script.dataset.recaptchaV3 = "true";
      document.head.appendChild(script);
    } else if (window.grecaptcha) {
      onLoad();
    }
  });

  return scriptPromise;
}

export async function getRecaptchaToken(action) {
  const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
  if (!siteKey) {
    throw new Error("reCAPTCHA is not configured. Add VITE_RECAPTCHA_SITE_KEY to the frontend .env file and restart Vite.");
  }

  const recaptcha = await loadRecaptcha(siteKey);
  await new Promise((resolve) => recaptcha.ready(resolve));
  return recaptcha.execute(siteKey, { action });
}
