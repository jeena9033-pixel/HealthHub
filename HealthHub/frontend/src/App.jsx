
import { useState } from "react";
import "./App.css";
import Home from "./Home";
import { useAuth, homePath } from "./auth";

function App() {
  const [page, setPage] = useState("home");
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState("PATIENT");

  const { login } = useAuth();

  // Open Login Page
  const openLogin = () => {
    setIsLogin(true);
    setPage("auth");
  };

  // Open Register Page
  const openRegister = () => {
    setIsLogin(true);
    setPage("auth");
    setSelectedRole("PATIENT");
  };

  // Submit Login / Registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    const username = form.elements.username.value.trim();
    const password = form.elements.password.value;

    try {
      setLoading(true);

      // LOGIN
      if (isLogin) {
        const loggedInUser = await login(
          username,
          password,
          selectedRole
        );

        alert("Login successful!");

        window.location.href = homePath(loggedInUser);
      }

      // REGISTER
      else {
        const fullName = form.elements.fullName.value.trim();
        const email = form.elements.email.value.trim();
        const phone = form.elements.phone.value.trim();

        const confirmPassword =
          form.elements.confirmPassword.value;

        if (password !== confirmPassword) {
          alert("Passwords do not match!");
          return;
        }

        const response = await fetch(
          "http://127.0.0.1:8000/api/auth/register/",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Accept": "application/json",
            },
            body: JSON.stringify({
              username,
              first_name: fullName,
              email,
              phone,
              password,
              confirm_password: confirmPassword,
              role: selectedRole,
            }),
          }
        );

        const responseText = await response.text();

        let data;

        try {
          data = JSON.parse(responseText);
        } catch {
          console.error("Invalid server response:", responseText);

          alert(
            `Server returned an invalid response. Status: ${response.status}`
          );
          return;
        }

        if (!response.ok) {
          alert(
            data.detail ||
            data.password?.[0] ||
            data.username?.[0] ||
            data.email?.[0] ||
            JSON.stringify(data)
          );
          return;
        }

        if (selectedRole === "PATIENT") {
          alert(
            "Patient registration successful! Please login."
          );
        } else {
          alert(
            "Registration successful! Your account is waiting for admin approval."
          );
        }

        setIsLogin(true);
        form.reset();
      }

    } catch (error) {
      console.error("Authentication Error:", error);

      alert(
        error.response?.data?.detail ||
        error.message ||
        "Server connection failed. Please check Django server."
      );

    } finally {
      setLoading(false);
    }
  };

  // HOME PAGE
  if (page === "home") {
    return (
      <Home
        onLogin={openLogin}
        onRegister={openRegister}
      />
    );
  }

  // LOGIN / REGISTER PAGE
  return (
    <div className="auth-page">

      <nav className="navbar">
        <div
          className="logo"
          onClick={() => setPage("home")}
          style={{ cursor: "pointer" }}
        >
          <span className="logo-icon">✚</span>
          Health Hub
        </div>

        <span className="nav-text">
          Your Health, Our Priority
        </span>
      </nav>

      <main className="auth-container">

        <section className="welcome-section">
          <div className="welcome-content">

            <span className="tagline">
              WELCOME TO HEALTH HUB
            </span>

            <h1>Your Health Journey Starts Here.</h1>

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

        <section className="form-section">

          <div className="form-card">

            <button
              type="button"
              className="back-home-btn"
              onClick={() => setPage("home")}
            >
              ← Back to Home
            </button>

            <div className="form-heading">

              <h2>
                {isLogin ? "Welcome Back!" : "Create Account"}
              </h2>

              <p>
                {isLogin
                  ? "Please enter your details to sign in."
                  : "Join Health Hub and manage your healthcare."}
              </p>

            </div>

            {/* Account Type */}
            <label htmlFor="accountRole">
              Select Account Type
            </label>

            <select
              id="accountRole"
              className="role-select"
              value={selectedRole}
              onChange={(e) => {
                setSelectedRole(e.target.value);
                setIsLogin(true);
              }}
              disabled={loading}
            >
              <option value="PATIENT">Patient</option>
              <option value="DOCTOR">Doctor</option>
              <option value="HOSPITAL_ADMIN">Hospital Admin</option>
              <option value="SUPER_ADMIN">Super Admin</option>
            </select>

            {/* Tabs */}
            <div className="tabs">

              <button
                className={isLogin ? "active" : ""}
                onClick={() => setIsLogin(true)}
                type="button"
                disabled={loading}
              >
                Login
              </button>

              {selectedRole !== "SUPER_ADMIN" && (
                <button
                  className={!isLogin ? "active" : ""}
                  onClick={() => setIsLogin(false)}
                  type="button"
                  disabled={loading}
                >
                  Register
                </button>
              )}

            </div>

            {/* Form */}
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

                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                  />

                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                  />
                </>
              )}

              <label>Username</label>
              <input
                type="text"
                name="username"
                placeholder="Enter your username"
                required
                autoComplete="username"
              />

              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                required
                minLength={8}
                autoComplete={
                  isLogin ? "current-password" : "new-password"
                }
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
                    autoComplete="new-password"
                  />
                </>
              )}

              {isLogin && (
                <div className="forgot">
                  <a href="#forgot">Forgot password?</a>
                </div>
              )}

              {!isLogin && selectedRole !== "PATIENT" && (
                <p className="approval-note">
                  Your account requires admin approval
                  before you can log in.
                </p>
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

            {selectedRole !== "SUPER_ADMIN" && (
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
            )}

            <p className="terms">
              By continuing, you agree to our Terms & Privacy Policy.
            </p>

          </div>

        </section>

      </main>

      <footer>
        © 2026 Health Hub. All rights reserved.
      </footer>

    </div>
  );
}

export default App;
