
import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useNavigate, Link } from "react-router-dom";
import { validateForm } from "../utils/validation";

import AuthInput from "../components/common/AuthInput";
import PasswordInput from "../components/common/PasswordInput";
import AuthLayout from "../components/layout/AuthLayout";

function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});
    setMessage("");

    const newErrors = validateForm({
      username,
      email,
      password,
      confirmPassword,
      isRegister: true,
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      await updateProfile(userCredential.user, {
        displayName: username.trim(),
      });

      setMessage("Registration successful! Welcome to BlogSpace.");

      setTimeout(() => navigate("/blogs"), 1500);

    } catch (error) {
      console.error("Registration error:", error);

      switch (error.code) {
        case "auth/email-already-in-use":
          setErrors({ email: "This email is already registered." });
          break;

        case "auth/invalid-email":
          setErrors({ email: "Invalid email address." });
          break;

        case "auth/weak-password":
          setErrors({ password: "Please choose a stronger password." });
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
      title="Create Account"
      subtitle="Create an account and start sharing your stories."
    >
      <form onSubmit={handleSubmit} noValidate>

        <AuthInput
          label="Username"
          id="username"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          error={errors.username}
          maxLength={20}
          autoComplete="username"
        />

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
          autoComplete="new-password"
        />

        <PasswordInput
          label="Confirm Password"
          id="confirmPassword"
          placeholder="Confirm your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          autoComplete="new-password"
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
          {submitting ? "Please wait..." : "Create Account"}
        </button>

      </form>

      <p className="auth-switch">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
