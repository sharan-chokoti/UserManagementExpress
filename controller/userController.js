let User=require("../model/user");
let bcrypt=require("bcrypt");
let jwt=require("jsonwebtoken");



let register= async (req,res)=>{
    
    let {name,email,password}=req.body; // destructring

    console.log(name,email,password);
 
    const salt=await bcrypt.genSalt(10);

    password= await bcrypt.hash(password,salt);
       
    let user=new User({name,email,password}); // imported and using schema from model 

    await user.save();


 // res.send(user) before token was sending user now just send JWT


   let payload= {id:user.id}

   // syntax = > jwt.sign(payload , secret key , expiresIn  ,callback)
   jwt.sign(
    payload,
    process.env.JWT_secret,

    {
       expiresIn:'1h'
    },(err,token)=>{
        if(err){
            throw err
        }
        else{
            res.send(token)
        }
    })

//    .catch(()=>{
//     console.log("error in signing jwt");
    
//    })

};

let login=async (req,res)=>{
    
    let {inp_email, inp_password}=req.body;
    let user= await User.findOne({email:inp_email})

    let isValidPswrd= await bcrypt.compare(inp_password,user.password)
    if(!isValidPswrd){
        res.status(400).send("user not found")
    }
    else{
        res.status(200).json(user)
    }

};

let profile=async(req,res)=>{ 
    
    res.status(200).send(req.user)}


let transaction=async (req,res)=>{

    res.send("welcome to transaction page")
}
let wishlist=async (req,res)=>{

    res.send("welcome to whislist Page page")
}


module.exports={login,profile,register,transaction,wishlist};