// import express from "express";
// import cors from "cors";
// import mongoose from "mongoose";

// const app= express();
// //PORT
// const PORT=2000;
// // CONNECT TO MONGODB
// mongoose.connect("mongodb://localhost:27017/SMS")
// .then(()=>console.log("Connected to MongoDB"))
// .catch((error)=>console.log("Error connecting to MongoDB:", error));

// // CREATE USER SCHEMA
// const UserSchema = new mongoose.Schema({
//     name:String,
//     email:String,
//     password:String
// });
// const useModel=mongoose.model('User',UserSchema);

// //LOGIN

// const loginSchema = new mongoose.Schema({
//     email:String,
//     password:String
// });

// const loginModel=mongoose.model('Login',loginSchema);

// //REGISTER USER

// app.post("/register",async(req,res)=>{
//     try{
//         const data= await useModel.create(req.body);
//         res.json(data)
//     }catch(err){
//         console.log(err);
//     }
// })

// app.post("/login",async(req,res)=>{
//     try{
//         const data= await useModel.findOne({email:req.body.email,password:req.body.password});
//         if(data){
//             res.json(data);

//         }else{
//             res.status(401).json({message:"Invalid email or password"});
//         }
//     }catch(err){
//         console.log(err);
//     }

// });

// app.use(cors());
// app.use(express.json());

// app.listen(PORT,()=>{
//     console.log(`Server is running on port ${PORT}`);
// });

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";

connectDB();

const app= express();

app.use(cors());
app.use(express.json());


app.use("/api/products",productRoutes);

//PORT
const PORT =process.env.PORT ||2000;


app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})