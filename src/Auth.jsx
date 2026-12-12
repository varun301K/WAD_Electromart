
import { useState } from "react";
import "./Auth.css";

function Auth({ onBack, onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    const users = JSON.parse(
      localStorage.getItem("electromartUsers") || "[]"
    );

    if (!isLogin) {
      if (!name.trim()) {
        setMessage("Please enter your name.");
        return;
      }

      if (password.length < 6) {
        setMessage("Password must be at least 6 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setMessage("Passwords do not match.");
        return;
      }

      if (users.some(user => user.email === email)) {
        setMessage("An account with this email already exists.");
        return;
      }

      users.push({ name, email, password });
      localStorage.setItem("electromartUsers", JSON.stringify(users));

      setMessage("Account created successfully! Please log in.");
      setIsLogin(true);
      setPassword("");
      setConfirmPassword("");
      return;
    }

    const user = users.find(
      user => user.email === email && user.password === password
    );

    if (!user) {
      setMessage("Invalid email or password.");
      return;
    }

    localStorage.setItem(
      "electromartCurrentUser",
      JSON.stringify({ name: user.name, email: user.email })
    );

    onLoginSuccess(user);
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <button className="auth-back" onClick={onBack}>
          ← Back to ElectroMart
        </button>

        <h1>Electro<span>Mart</span></h1>

        <h2>{isLogin ? "Welcome Back!" : "Create Your Account"}</h2>
        <p className="auth-subtitle">
          {isLogin
            ? "Login to continue shopping."
            : "Join ElectroMart and start shopping."}
        </p>

        <div className="auth-tabs">
          <button
            className={isLogin ? "active" : ""}
            onClick={() => {
              setIsLogin(true);
              setMessage("");
            }}
          >
            Login
          </button>

          <button
            className={!isLogin ? "active" : ""}
            onClick={() => {
              setIsLogin(false);
              setMessage("");
            }}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="auth-field">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="auth-field">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          {!isLogin && (
            <div className="auth-field">
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          )}

          {message && <p className="auth-message">{message}</p>}

          <button type="submit" className="auth-submit">
            {isLogin ? "Login" : "Create Account"}
          </button>
        </form>

        <p className="auth-switch">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
            }}
          >
            {isLogin ? " Sign Up" : " Login"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Auth;
