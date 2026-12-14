export default function verifyRecaptcha(expectedAction) {
  return async (req, res, next) => {
    try {
      const token = req.body.recaptchaToken;
      const secret = process.env.RECAPTCHA_SECRET_KEY;

      if (!secret) {
        return res.status(500).json({ message: "reCAPTCHA is not configured on the server." });
      }
      if (!token || typeof token !== "string") {
        return res.status(400).json({ message: "reCAPTCHA verification is required. Please try again." });
      }

      const body = new URLSearchParams({ secret, response: token });
      const googleResponse = await fetch("https://www.google.com/recaptcha/api/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body
      });
      if (!googleResponse.ok) {
        return res.status(502).json({ message: "Could not verify reCAPTCHA. Please try again." });
      }

      const result = await googleResponse.json();
      const minimumScore = Number(process.env.RECAPTCHA_MIN_SCORE || 0.5);
      const expectedHostname = process.env.RECAPTCHA_EXPECTED_HOSTNAME;

      if (!result.success || result.action !== expectedAction || Number(result.score) < minimumScore) {
        return res.status(403).json({ message: "Security verification failed. Please try again." });
      }
      if (expectedHostname && result.hostname !== expectedHostname) {
        return res.status(403).json({ message: "Security verification hostname mismatch." });
      }

      next();
    } catch (error) {
      console.error("reCAPTCHA verification error:", error.message);
      return res.status(502).json({ message: "Security verification is temporarily unavailable." });
    }
  };
}
