
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BrainCircuit,
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight
} from "lucide-react";
import { getRecaptchaToken } from "../lib/recaptcha";
import { submitAuth } from "../lib/authApi";
import RecaptchaV3Button from "../components/RecaptchaV3Button";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [recaptchaCreatedAt, setRecaptchaCreatedAt] = useState(0);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!recaptchaToken) {
      setError("Please click Verify to complete the reCAPTCHA security check.");
      return;
    }

    setIsSubmitting(true);
    try {
      const freshToken = Date.now() - recaptchaCreatedAt < 110000
        ? recaptchaToken
        : await getRecaptchaToken("login");
      await submitAuth("login", { email: email.trim(), password, recaptchaToken: freshToken });
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Unable to log in. Please try again.");
    } finally {
      setIsSubmitting(false);
      setRecaptchaToken("");
      setRecaptchaCreatedAt(0);
    }
  };

  return (
    <div className="auth-page">

      <Link to="/" className="auth-logo">
        <BrainCircuit size={29} />
        Prep<span>AI</span>
      </Link>

      <div className="auth-container">

        <div className="auth-info">
          <div className="auth-info-content">
            <span className="auth-tag">WELCOME BACK</span>

            <h1>
              Your next opportunity
              <br />
              starts <span>here.</span>
            </h1>

            <p>
              Continue your journey towards career success.
              Practise interviews, improve your resume and
              become interview-ready with PrepAI.
            </p>

            <div className="auth-benefits">
              <div>✓ AI-powered mock interviews</div>
              <div>✓ Personalised career preparation</div>
              <div>✓ Smart resume analysis</div>
            </div>
          </div>

          <div className="auth-decoration">
            <BrainCircuit size={180} strokeWidth={0.7} />
          </div>
        </div>

        <div className="auth-form-section">

          <div className="auth-form-wrapper">

            <span className="form-subtitle">YOUR CAREER JOURNEY</span>

            <h2>Welcome back!</h2>

            <p className="form-description">
              Enter your details to access your account.
            </p>

            <form onSubmit={handleLogin}>

              <div className="form-group">
                <label>Email Address</label>

                <div className="input-wrapper">
                  <Mail size={18} />

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>

                <div className="input-wrapper">
                  <Lock size={18} />

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword
                      ? <EyeOff size={18} />
                      : <Eye size={18} />
                    }
                  </button>
                </div>
              </div>

              <RecaptchaV3Button
                action="login"
                token={recaptchaToken}
                onToken={(token, createdAt) => {
                  setRecaptchaToken(token);
                  setRecaptchaCreatedAt(createdAt);
                }}
                onError={setError}
              />

              <div className="form-options">
                <label className="remember-label">
                  <input type="checkbox" />
                  Remember me
                </label>

                <Link to="/forgot-password">
                  Forgot password?
                </Link>
              </div>

              {error && (
                <p className="form-error">{error}</p>
              )}

              <button type="submit" className="auth-submit" disabled={isSubmitting || !recaptchaToken}>
                {isSubmitting ? "Signing In..." : "Sign In"}
                <ArrowRight size={18} />
              </button>

            </form>

            <div className="auth-divider">
              <span>OR</span>
            </div>

            <p className="auth-switch">
              Don't have an account?
              <Link to="/register"> Create Account</Link>
            </p>

          </div>

        </div>
      </div>

      <p className="auth-footer">
        © 2026 PrepAI. All rights reserved.
      </p>

    </div>
  );
}

export default Login;
