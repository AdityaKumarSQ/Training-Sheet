
import "dotenv/config";
import express from "express";
import connectdb from "./config/db.js"


const app = express();

await connectdb();
const PORT = process.env.PORT || 3000;
app.use("/", (req,res)=>{
    res.send("Hello World");
})

app.listen(PORT,()=>{
    console.log(`Server is Running on port ${PORT}`);
    
})


