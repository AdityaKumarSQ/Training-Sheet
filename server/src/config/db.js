import mongoose from "mongoose";


 const mongoURI= process.env.MONGO_URI;
if (!mongoURI) {
    throw new Error("MONGO_URI is missing in environment variables");
}
async function connectdb(){
    try {
        await mongoose.connect(mongoURI);
        console.log("connected to Mongodb");
        
    } catch (error) {
        console.error("mongodb connection  error:" , error);
        process.exit(1);
    }
}
 export default connectdb;