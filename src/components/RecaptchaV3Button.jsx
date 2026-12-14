import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { getRecaptchaToken } from "../lib/recaptcha";

function RecaptchaV3Button({ action, token, onToken, onError }) {
  const [isChecking, setIsChecking] = useState(false);

  const verify = async () => {
    setIsChecking(true);
    onError("");
    try {
      const nextToken = await getRecaptchaToken(action);
      onToken(nextToken, Date.now());
    } catch (error) {
      onToken("", 0);
      onError(error.message || "reCAPTCHA verification could not start.");
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="recaptcha-v3-panel">
      <div className="recaptcha-v3-copy">
        <ShieldCheck size={19} />
        <div>
          <strong>reCAPTCHA security check</strong>
          <span>{token ? "Token ready; the backend checks it when you submit." : "Run the security check before continuing."}</span>
        </div>
      </div>
      <button type="button" className="recaptcha-v3-button" onClick={verify} disabled={isChecking}>
        {isChecking ? "Checking..." : token ? "Check ready" : "Verify"}
      </button>
    </div>
  );
}

export default RecaptchaV3Button;
