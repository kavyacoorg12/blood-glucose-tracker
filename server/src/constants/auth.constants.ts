export const authMessages = {
  SUCCESS: {
    SIGNUP: "Account created successfully",
    LOGIN: "Login successful",
    LOGOUT: "Logged out successfully",
    CURRENT_USER: "User details fetched successfully",
  },

  ERROR: {
    EMAIL_ALREADY_REGISTERED: "Email already registered",
    INVALID_CREDENTIALS: "Invalid email or password",
    USER_NOT_FOUND: "User not found",
    UNAUTHORIZED: "Please login to continue",

    NAME_REQUIRED: "Name is required",
    INVALID_NAME: "Name must contain at least 2 letters",
    NAME_TOO_LONG: "Name must not exceed 50 characters",
    EMAIL_REQUIRED: "Email is required",
    INVALID_EMAIL: "Please enter a valid email address",
    PASSWORD_REQUIRED: "Password is required",
    INVALID_PASSWORD:
      "Password must be 8–72 characters and contain at least one uppercase letter, lowercase letter, number, and special character",
  },
};
