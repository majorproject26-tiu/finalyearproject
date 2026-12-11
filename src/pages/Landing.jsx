
import { Link } from "react-router-dom";
import {
  BrainCircuit,
  FileText,
  ChartNoAxesCombined,
  MessageSquare,
  ArrowRight,
  CheckCircle
} from "lucide-react";

import Navbar from "../components/Navbar";

function Landing() {
  const features = [
    {
      icon: BrainCircuit,
      title: "AI Mock Interviews",
      desc: "Practise real interview questions with an AI interviewer."
    },
    {
      icon: FileText,
      title: "Smart CV Builder",
      desc: "Create professional and ATS-friendly resumes."
    },
    {
      icon: MessageSquare,
      title: "Resume Feedback",
      desc: "Get personalised feedback and improve your resume."
    },
    {
      icon: ChartNoAxesCombined,
      title: "Performance Analytics",
      desc: "Track your interview scores and progress."
    }
  ];

  return (
    <div className="landing-page">
      <Navbar />

      <section className="hero container">
        <div className="hero-content">
          <div className="hero-badge">
            <BrainCircuit size={16} />
            AI-POWERED CAREER PLATFORM
          </div>

          <h1>
            Prepare smarter.
            <br />
            Interview <span>better.</span>
          </h1>

          <p>
            Your personal AI career assistant.
            Practise interviews, build professional resumes
            and discover your potential with PrepAI.
          </p>

          <div className="hero-actions">
            <Link to="/register">
              <button className="primary-btn">
                Get Started <ArrowRight size={17} />
              </button>
            </Link>

            <a href="#features">
              <button className="secondary-btn">
                Explore Features
              </button>
            </a>
          </div>

          <div className="hero-points">
            <span><CheckCircle size={15} /> AI-powered practice</span>
            <span><CheckCircle size={15} /> Resume analysis</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="preview-card">
            <div className="preview-top">
              <span className="preview-dot"></span>
              <span className="preview-dot"></span>
              <span className="preview-dot"></span>
              <span>PrepAI Dashboard</span>
            </div>

            <div className="preview-body">
              <div className="preview-welcome">
                <small>YOUR CAREER DASHBOARD</small>
                <h3>Welcome back!</h3>
                <p>Ready to improve your skills?</p>
              </div>

              <div className="preview-stats">
                <div>
                  <BrainCircuit />
                  <strong>12</strong>
                  <small>Interviews</small>
                </div>

                <div>
                  <ChartNoAxesCombined />
                  <strong>85%</strong>
                  <small>Performance</small>
                </div>
              </div>

              <div className="preview-progress">
                <div>
                  <strong>Weekly progress</strong>
                  <span>75%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="floating-icon"><BrainCircuit size={27}/></div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="container">
          <div className="section-heading">
            <span>OUR FEATURES</span>
            <h2>Everything you need to prepare</h2>
            <p>One platform. All your career preparation tools.</p>
          </div>

          <div className="feature-grid">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="feature-card" key={index}>
                  <div className="feature-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <ArrowRight size={19} className="feature-arrow" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="container section-heading">
          <span>HOW IT WORKS</span>
          <h2>Your journey to career readiness</h2>

          <div className="steps-grid">
            <div className="step-card">
              <span>01</span>
              <h3>Create your profile</h3>
              <p>Set up your account and select your career goals.</p>
            </div>

            <div className="step-card">
              <span>02</span>
              <h3>Practise with AI</h3>
              <p>Take mock interviews and improve your answers.</p>
            </div>

            <div className="step-card">
              <span>03</span>
              <h3>Improve and succeed</h3>
              <p>Analyse your performance and build a stronger CV.</p>
            </div>
          </div>
        </div>
      </section>

      <footer id="about" className="footer">
        <div className="container footer-content">
          <div className="logo">
            <BrainCircuit size={24}/>
            Prep<span className="logo-highlight">AI</span>
          </div>
          <p>Your AI-powered career preparation partner.</p>
          <span>© 2026 PrepAI. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
