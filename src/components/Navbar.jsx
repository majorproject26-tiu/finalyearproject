
import { Link } from "react-router-dom";
import { BrainCircuit } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <BrainCircuit size={27} />
        <span>Prep<span className="logo-highlight">AI</span></span>
      </Link>

      <div className="nav-links">
        <a href="#features">Features</a>
        <a href="#how-it-works">How it works</a>
        <a href="#about">About</a>
      </div>

      <div className="nav-actions">
        <Link to="/login" className="login-link">
          Login
        </Link>

        <Link to="/register">
          <button className="primary-btn">Get Started</button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
