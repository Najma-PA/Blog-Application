
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useNavigate, Link } from "react-router-dom";
import { validateForm } from "../utils/validation";

import AuthInput from "../components/common/AuthInput";
import PasswordInput from "../components/common/PasswordInput";
import AuthLayout from "../components/layout/AuthLayout";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});
    setMessage("");

    const newErrors = validateForm({ email, password });
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);

      setMessage("Login successful! Welcome back.");

      setTimeout(() => navigate("/blogs"), 1500);

    } catch (error) {
      console.error("Login error:", error);

      switch (error.code) {
        case "auth/invalid-credential":
        case "auth/user-not-found":
        case "auth/wrong-password":
          setErrors({ general: "Incorrect email or password." });
          break;

        case "auth/invalid-email":
          setErrors({ email: "Invalid email address." });
          break;

        default:
          setErrors({ general: "Something went wrong. Please try again." });
      }

    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Login to continue to BlogSpace."
    >
      <form onSubmit={handleSubmit} noValidate>

        <AuthInput
          label="Email Address"
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          autoComplete="email"
        />

        <PasswordInput
          label="Password"
          id="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          autoComplete="current-password"
        />

        {errors.general && (
          <p className="error-message">{errors.general}</p>
        )}

        {message && (
          <p className="success-message">{message}</p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="primary-btn"
        >
          {submitting ? "Please wait..." : "Login"}
        </button>

      </form>

      <p className="auth-switch">
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
