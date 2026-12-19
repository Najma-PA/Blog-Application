
export const validateForm = ({
  username = "",
  email = "",
  password = "",
  confirmPassword = "",
  isRegister = false,
}) => {
  const errors = {};

  const trimmedEmail = email.trim();

  // Username validation (only during registration)
  if (isRegister) {
    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      errors.username = "Username is required.";
    } else if (trimmedUsername.length < 3) {
      errors.username = "Username must be at least 3 characters.";
    } else if (trimmedUsername.length > 20) {
      errors.username = "Username cannot exceed 20 characters.";
    }
  }

  // Email validation
  if (!trimmedEmail) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  // Password validation
  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < 6) {
    errors.password = "Password must contain at least 6 characters.";
  }

  // Confirm password validation (only during registration)
  if (isRegister) {
    if (!confirmPassword) {
      errors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }
  }

  return errors;
};
