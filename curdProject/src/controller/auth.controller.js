const { signupService, loginService } = require("../service/auth.service");
const jwt = require("jsonwebtoken");

const signup = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    const user = await signupService({
      fullname,
      email,
      password,
    });
    return res.status(201).json({
      message: "signup successful",
      data: user,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await loginService({
      email,
      password,
    });

    const token = jwt.sign({ id: user.id }, process.env.JSON_SECRET_KEY, {
      expiresIn: "2h",
    });
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user,
    });
  } catch (error) {
    console.error(error);
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

module.exports = { signup, login };
