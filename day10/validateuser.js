function validateUser(data) {
  const errors = [];

  if (!data || typeof data !== "object") {
    return ["Request body is required"];
  }

  if (!data.username || typeof data.username !== "string" || data.username.trim().length < 3) {
    errors.push("Username must be at least 3 characters");
  }

  if (data.emailId && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.emailId)) {
    errors.push("Invalid emailId format");
  }

  if (data.password !== undefined) {
    const strongPassword =
      typeof data.password === "string" &&
      data.password.length >= 6 &&
      /[A-Z]/.test(data.password) &&
      /[0-9]/.test(data.password) &&
      /[^A-Za-z0-9]/.test(data.password);

    if (!strongPassword) {
      errors.push("Password must be 6+ chars with uppercase, number, and special character");
    }
  }

  if (data.age !== undefined && (!Number.isInteger(data.age) || data.age < 18)) {
    errors.push("Age must be an integer >= 18");
  }

  return errors;
}

module.exports = validateUser;