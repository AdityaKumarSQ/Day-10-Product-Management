const express=require("express");
const { signup, login } = require("../controller/auth.controller");
const { validateSignup, validateLogin } = require("../middleware/user.validate");

const router= express.Router();


router.post("/signup",validateSignup,signup);
router.post("/login",validateLogin,login);


module.exports=router;