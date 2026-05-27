import mongoose from 'mongoose';

const connectDB= async(req,res)=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/sms");
        console.log("Connected to MongoDB");
    }catch(err){
        console.log("Error connecting to MongoDB:",err);

    }

}
export default connectDB;