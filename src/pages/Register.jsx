
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BrainCircuit,
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  GraduationCap,
  BriefcaseBusiness,
  ArrowRight
} from "lucide-react";
import { getRecaptchaToken } from "../lib/recaptcha";
import { submitAuth } from "../lib/authApi";
import RecaptchaV3Button from "../components/RecaptchaV3Button";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    education: "",
    jobRole: ""
  });

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [recaptchaCreatedAt, setRecaptchaCreatedAt] = useState(0);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    const {
      fullName,
      email,
      password,
      confirmPassword,
      education,
      jobRole
    } = formData;

    if (
      !fullName ||
      !email ||
      !password ||
      !confirmPassword ||
      !education ||
      !jobRole
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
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
        : await getRecaptchaToken("register");
      await submitAuth("register", {
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        education,
        jobRole,
        recaptchaToken: freshToken
      });
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Unable to create account. Please try again.");
    } finally {
      setIsSubmitting(false);
      setRecaptchaToken("");
      setRecaptchaCreatedAt(0);
    }
  };

  return (
    <div className="auth-page register-page">

      <Link to="/" className="auth-logo">
        <BrainCircuit size={29} />
        Prep<span>AI</span>
      </Link>

      <div className="auth-container register-container">

        {/* LEFT SECTION */}

        <div className="auth-info register-info">

          <div className="auth-info-content">

            <span className="auth-tag">
              START YOUR JOURNEY
            </span>

            <h1>
              Build your skills.
              <br />
              Shape your <span>future.</span>
            </h1>

            <p>
              Join PrepAI and take control of your career
              preparation with AI-powered tools,
              personalised interviews and smart resume building.
            </p>

            <div className="auth-benefits">
              <div>✓ Practise with AI interview simulations</div>
              <div>✓ Build professional resumes</div>
              <div>✓ Track your career preparation</div>
            </div>

          </div>

          <div className="auth-decoration">
            <BrainCircuit size={180} strokeWidth={0.7} />
          </div>

        </div>

        {/* RIGHT SECTION */}

        <div className="auth-form-section register-form-section">

          <div className="auth-form-wrapper">

            <span className="form-subtitle">
              CREATE YOUR ACCOUNT
            </span>

            <h2>Get Started</h2>

            <p className="form-description">
              Create your account to begin your journey.
            </p>

            <form onSubmit={handleRegister}>

              {/* FULL NAME */}

              <div className="form-group">
                <label>Full Name</label>

                <div className="input-wrapper">
                  <UserRound size={18} />

                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* EMAIL */}

              <div className="form-group">
                <label>Email Address</label>

                <div className="input-wrapper">
                  <Mail size={18} />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* EDUCATION */}

              <div className="form-group">
                <label>Education</label>

                <div className="input-wrapper">
                  <GraduationCap size={18} />

                  <select
                    name="education"
                    value={formData.education}
                    onChange={handleChange}
                  >
                    <option value="">Select education</option>
                    <option value="High School">High School</option>
                    <option value="Diploma">Diploma</option>
                    <option value="Undergraduate">Undergraduate</option>
                    <option value="Graduate">Graduate</option>
                    <option value="Postgraduate">Postgraduate</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* JOB ROLE */}

              <div className="form-group">
                <label>Preferred Job Role</label>

                <div className="input-wrapper">
                  <BriefcaseBusiness size={18} />

                  <select
                    name="jobRole"
                    value={formData.jobRole}
                    onChange={handleChange}
                  >
                    <option value="">Select your preferred role</option>
                    <option value="Web Developer">Web Developer</option>
                    <option value="Python Developer">Python Developer</option>
                    <option value="Java Developer">Java Developer</option>
                    <option value="Data Analyst">Data Analyst</option>
                    <option value="Software Developer">Software Developer</option>
                    <option value="UI/UX Designer">UI/UX Designer</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* PASSWORD */}

              <div className="form-group">
                <label>Password</label>

                <div className="input-wrapper">
                  <Lock size={18} />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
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

              {/* CONFIRM PASSWORD */}

              <div className="form-group">
                <label>Confirm Password</label>

                <div className="input-wrapper">
                  <Lock size={18} />

                  <input
                    type={showConfirm ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirm(!showConfirm)}
                  >
                    {showConfirm
                      ? <EyeOff size={18} />
                      : <Eye size={18} />
                    }
                  </button>
                </div>
              </div>

              <RecaptchaV3Button
                action="register"
                token={recaptchaToken}
                onToken={(token, createdAt) => {
                  setRecaptchaToken(token);
                  setRecaptchaCreatedAt(createdAt);
                }}
                onError={setError}
              />

              {/* ERROR MESSAGE */}

              {error && (
                <p className="form-error">{error}</p>
              )}

              {/* SUBMIT */}

              <button type="submit" className="auth-submit" disabled={isSubmitting || !recaptchaToken}>
                {isSubmitting ? "Creating Account..." : "Create Account"}
                <ArrowRight size={18} />
              </button>

            </form>

            <div className="auth-divider">
              <span>OR</span>
            </div>

            <p className="auth-switch">
              Already have an account?
              <Link to="/login"> Sign In</Link>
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

export default Register;
