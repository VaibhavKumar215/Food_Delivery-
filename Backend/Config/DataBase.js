import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const URI = process.env.MongodbURI

export const connectDB = async()=>{
    await mongoose.connect(URI)
    .then(()=>console.log("DB Connected"))
    .catch((error)=>console.log("Failed to Connect DB server",error))

    const db = mongoose.connection;
    db.on("connected",()=>{
        console.log("Database connection successfull")
    })

    db.on("error",()=>{
        console.log("Somoe Error is occured")
    })

    db.on("disconnected",()=>{
        console.log("Database connection is disconnected")
    })
    
}