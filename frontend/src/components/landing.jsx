
import { Link } from "react-router-dom";
import "../style/landing.css";

const Landing = () => {
  return (
    <div className="landing-page">

      {/* Navbar */}
      <nav className="navbar">
        <Link to="/" className="brand">
          <span>LMS</span>
        </Link>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <Link to="/login" className="nav-login">
            Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="hero">

        <div className="hero-badge">
          <span className="badge-dot"></span>
          YOUR LEARNING JOURNEY STARTS HERE
        </div>

        <h1>
          Unlock Your Potential
          <br />
          With <span>LMS.</span>
        </h1>

        <p className="hero-description">
          A smarter way to learn, teach and share knowledge.
          Connect with expert educators and explore courses
          designed to shape your future.
        </p>

        {/* Authentication Buttons */}
        <div className="hero-buttons">

          <Link to="/login" className="btn btn-primary">
            Login <span>→</span>
          </Link>

          <Link to="/signup" className="btn btn-secondary">
            Sign Up <span>↗</span>
          </Link>

        </div>

        <div className="hero-note">
          Join as a Student or Teacher and get started today.
        </div>

        {/* Features */}
        <div className="features" id="features">

          <div className="feature-card">
            <div className="feature-icon"></div>
            <h3>Learn</h3>
            <p>Explore courses and expand your knowledge.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"></div>
            <h3>Connect</h3>
            <p>Learn and collaborate with a growing community.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"></div>
            <h3>Grow</h3>
            <p>Develop skills and achieve your goals.</p>
          </div>

        </div>

      </main>

    </div>
  );
};

export default Landing;
