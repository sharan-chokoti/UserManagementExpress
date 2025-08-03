let jwt=require("jsonwebtoken");
let User=require("../model/user")

let verify_token= async(req,res,next)=>{

    let token = await req.header('Authorization');
    if(token){
    try{
     let payload=jwt.verify(token,process.env.JWT_secret);
     console.log(payload.id);
     let user=await User.findById(payload.id);
     console.log(user);
     req.user=user
     next();

    }
    catch{
      res.send("invalid token")
    }

    }

    else{
        res.send("no access")
    }
}
module.exports=verify_token;