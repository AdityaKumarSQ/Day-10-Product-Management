const express=require("express");
const userRoute=require("./auth.route");
const router= express.Router();
const productRoute=require("./product.route");


router.use("/auth",userRoute);
router.use("/auth",productRoute);

module.exports=router;