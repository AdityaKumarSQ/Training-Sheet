
import "dotenv/config";
import express from "express";
import connectdb from "./config/db.js"

import userRoutes from "./routes/user.routes.js";


// import os from 'node:os';

// console.log('Platform & Arch:', os.platform(), os.arch()); // e.g., 'win32' 'x64' or 'linux' 'arm64'
// console.log('Logical CPU Cores:', os.cpus().length);       // Used to size cluster/worker pools
// console.log('Free RAM (MB):', Math.round(os.freemem() / 1024 / 1024));
// console.log('Total RAM (MB):', Math.round(os.totalmem() / 1024 / 1024));
// console.log('Temp Directory:', os.tmpdir());               // Safe place for scratch files

const app = express();
app.use(express.json({ limit: '16kb' }));
await connectdb();


const PORT = process.env.PORT || 3000;

app.use("/api/user",userRoutes);


app.use("/health", (req,res)=>{
  // res.send("Working Fine")
   res.status(200).json({status:"Working Fine "});
})
// 2. Catch-all for any unmatched route (must be AFTER all valid routes)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

app.listen(PORT,()=>{
    console.log(`Server is Running on port ${PORT}`);
    
})


