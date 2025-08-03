const mongoosedb=require("mongoose");
let userSchema=new mongoosedb.Schema({

name:{
    type:String,
    required:true
},

email:{
    type:String,
    required:true
},

password:{
    type:String,
    required:true
},
})

module.exports=mongoosedb.model('User',userSchema);