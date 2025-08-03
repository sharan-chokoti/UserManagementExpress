const express=require("express");
const verify_token=require("../Middleware/Verification")

const router=express.Router();

const {login,profile,register,transaction,wishlist}=require("../controller/userController");


router.post("/register",register);
router.get("/login",login);
router.post("/profile",verify_token,profile);
router.get("/transaction",verify_token,transaction);
router.get("/wishlist",verify_token,wishlist);




module.exports=router;