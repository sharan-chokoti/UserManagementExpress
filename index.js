const express=require("express");
const dotenv=require("dotenv");
const userRouter=require("./routes/userRoutes");   //importing routing endpoints
const connectDB = require("./config/database");
dotenv.config();
const app=express();
app.use(express.json());//middleware handle req.body
connectDB();



const PORT=process.env.PORT || 5000;

app.use("/api/user",userRouter);//to handle routes




app.listen(PORT,()=>console.log(`Running on http//localhost:${PORT}`));