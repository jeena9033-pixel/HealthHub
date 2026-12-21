
import { useState } from "react";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    const username = form.elements.username.value.trim();
    const password = form.elements.password.value;

    // Registration validation
    if (!isLogin) {
      const fullName = form.elements.fullName.value.trim();
      const email = form.elements.email.value.trim();
      const confirmPassword =
        form.elements.confirmPassword.value;

      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      if (!fullName || !email) {
        alert("Please fill in all required fields.");
        return;
      }
    }

    // API URL
    const url = isLogin
      ? "http://127.0.0.1:8000/api/auth/login/"
      : "http://127.0.0.1:8000/api/auth/register/";

    // Request body
    const body = isLogin
      ? {
          username,
          password,
        }
      : {
          username,
          first_name: form.elements.fullName.value.trim(),
          email: form.elements.email.value.trim(),
          password,
          confirm_password:
            form.elements.confirmPassword.value,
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
        alert(
          data.detail ||
          data.password ||
          data.username ||
          data.email ||
          JSON.stringify(data)
        );
        return;
      }

      if (isLogin) {
        // Save JWT tokens
        localStorage.setItem("accessToken", data.access);
        localStorage.setItem("refreshToken", data.refresh);

        // Save user information
        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );

        alert("Login successful!");

        // Dashboard redirect can be added here
        // window.location.href = "/dashboard";

      } else {
        alert("Registration successful! Please login.");

        setIsLogin(true);
        form.reset();
      }

    } catch (error) {
      console.error("Authentication Error:", error);

      alert(
        "Server connection failed. Please check Django server and API connection."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">✚</span>
          Health Hub
        </div>

        <span className="nav-text">
          Your Health, Our Priority
        </span>
      </nav>

      {/* Main Container */}
      <main className="auth-container">

        {/* Welcome Section */}
        <section className="welcome-section">
          <div className="welcome-content">

            <span className="tagline">
              WELCOME TO HEALTH HUB
            </span>

            <h1>
              Your Health Journey Starts Here.
            </h1>

            <p>
              Find trusted hospitals, connect with experienced
              doctors, and manage your healthcare appointments
              in one place.
            </p>

            <div className="features">
              <div>✓ Find hospitals near you</div>
              <div>✓ Book doctor appointments</div>
              <div>✓ Manage your medical records</div>
            </div>

          </div>
        </section>

        {/* Form Section */}
        <section className="form-section">
          <div className="form-card">

            {/* Heading */}
            <div className="form-heading">
              <h2>
                {isLogin
                  ? "Welcome Back!"
                  : "Create Account"}
              </h2>

              <p>
                {isLogin
                  ? "Please enter your details to sign in."
                  : "Join Health Hub and manage your healthcare."}
              </p>
            </div>

            {/* Login / Register Tabs */}
            <div className="tabs">

              <button
                className={isLogin ? "active" : ""}
                onClick={() => setIsLogin(true)}
                type="button"
                disabled={loading}
              >
                Login
              </button>

              <button
                className={!isLogin ? "active" : ""}
                onClick={() => setIsLogin(false)}
                type="button"
                disabled={loading}
              >
                Register
              </button>

            </div>

            {/* Authentication Form */}
            <form onSubmit={handleSubmit}>

              {/* Full Name */}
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

              {/* Email */}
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

              {/* Username */}
              <label>Username</label>

              <input
                type="text"
                name="username"
                placeholder="Enter your username"
                required
                autoComplete="username"
              />

              {/* Password */}
              <label>Password</label>

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                required
                minLength={8}
                autoComplete={
                  isLogin
                    ? "current-password"
                    : "new-password"
                }
              />

              {/* Confirm Password */}
              {!isLogin && (
                <>
                  <label>Confirm Password</label>

                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                  />
                </>
              )}

              {/* Forgot Password */}
              {isLogin && (
                <div className="forgot">
                  <a href="#forgot">
                    Forgot password?
                  </a>
                </div>
              )}

              {/* Submit Button */}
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

            {/* Switch Login / Register */}
            <p className="switch-text">

              {isLogin
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                onClick={() => setIsLogin(!isLogin)}
                type="button"
                disabled={loading}
              >
                {isLogin ? " Register" : " Login"}
              </button>

            </p>

            {/* Terms */}
            <p className="terms">
              By continuing, you agree to our Terms & Privacy Policy.
            </p>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer>
        © 2026 Health Hub. All rights reserved.
      </footer>

    </div>
  );
}

export default App;
