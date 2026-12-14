const User = require("../model/user.model");
const bcrypt = require("bcrypt");

const signupService = async ({ fullname, email, password }) => {
  // 1. Check if user already exists
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    const error = new Error("Email already registered");
    error.statusCode = 409;
    throw error;
  }

  // 2. Hash the password
  const hashedPassword = await bcrypt.hash(password, 10);

  // 3. Create a new user
  const user = await User.create({
    fullname,
    email,
    password: hashedPassword,
  });

  // 4. Return safe user information
  return {
    id: user._id,
    fullname: user.fullname,
    email: user.email,
  };
};

const loginService = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).json({
      success: false,
      status: "Invalid User or Password",
    });
  }

  return {
    id: user._id,
    fullname: user.fullname,
    email: user.email,
  };
};

module.exports = { signupService, loginService };
