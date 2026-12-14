const express = require("express");
const { signup, login } = require("../controller/auth.controller");
const validate = require("../middleware/validate.middleware");
const {
  signupSchema,
  loginSchema,
} = require("../middleware/validation.middleware");

const router = express.Router();

router.post("/signup", validate(signupSchema), signup);
router.post("/login", validate(loginSchema), login);

module.exports = router;
