
import { useState } from "react";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const email = form.email.value;
    const username = form.username.value;
    const password = form.password.value;

    if (!isLogin && password !== form.confirmPassword.value) {
      alert("Passwords do not match!");
      return;
    }

    const url = isLogin
      ? "http://127.0.0.1:8000/api/auth/login/"
      : "http://127.0.0.1:8000/api/auth/register/";

    const body = isLogin
      ? { username, password }
      : {
          username,
          first_name: form.fullName.value,
          email,
          password,
          confirm_password: form.confirmPassword.value,
        };

    try {
      setLoading(true);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(JSON.stringify(data));
        return;
      }

      if (isLogin) {
        localStorage.setItem("accessToken", data.access);
        localStorage.setItem("refreshToken", data.refresh);
        alert("Login successful!");
      } else {
        alert("Registration successful! Please login.");
        setIsLogin(true);
      }
    } catch (error) {
      alert("Server connection failed. Check Django server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">✚</span>
          Health Hub
        </div>
        <span className="nav-text">Your Health, Our Priority</span>
      </nav>

      <main className="auth-container">
        <section className="welcome-section">
          <div className="welcome-content">
            <span className="tagline">WELCOME TO HEALTH HUB</span>
            <h1>Your Health Journey Starts Here.</h1>
            <p>
              Find trusted hospitals, connect with experienced doctors,
              and manage your healthcare appointments in one place.
            </p>
            <div className="features">
              <div>✓ Find hospitals near you</div>
              <div>✓ Book doctor appointments</div>
              <div>✓ Manage your medical records</div>
            </div>
          </div>
        </section>

        <section className="form-section">
          <div className="form-card">
            <div className="form-heading">
              <h2>{isLogin ? "Welcome Back!" : "Create Account"}</h2>
              <p>
                {isLogin
                  ? "Please enter your details to sign in."
                  : "Join Health Hub and manage your healthcare."}
              </p>
            </div>

            <div className="tabs">
              <button
                className={isLogin ? "active" : ""}
                onClick={() => setIsLogin(true)}
                type="button"
              >
                Login
              </button>
              <button
                className={!isLogin ? "active" : ""}
                onClick={() => setIsLogin(false)}
                type="button"
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <>
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    required
                  />
                </>
              )}

              {!isLogin && (
                <>
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                  />
                </>
              )}

              <label>Username</label>
              <input
                type="text"
                name="username"
                placeholder="Enter your username"
                required
              />

              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                required
                minLength={8}
              />

              {!isLogin && (
                <>
                  <label>Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    required
                    minLength={8}
                  />
                </>
              )}

              {isLogin && (
                <div className="forgot">
                  <a href="#forgot">Forgot password?</a>
                </div>
              )}

              <button
                className="submit-btn"
                type="submit"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : isLogin
                    ? "Login to Health Hub →"
                    : "Create Account →"}
              </button>
            </form>

            <p className="switch-text">
              {isLogin
                ? "Don't have an account?"
                : "Already have an account?"}
              <button
                onClick={() => setIsLogin(!isLogin)}
                type="button"
              >
                {isLogin ? " Register" : " Login"}
              </button>
            </p>

            <p className="terms">
              By continuing, you agree to our Terms & Privacy Policy.
            </p>
          </div>
        </section>
      </main>

      <footer>© 2026 Health Hub. All rights reserved.</footer>
    </div>
  );
}

export default App;
