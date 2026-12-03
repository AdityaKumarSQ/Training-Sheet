import User from "../model/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

//Signup routes
export const signUp= async (req,res)=>{

    try {
        const { fullname,email,password}= req.body;

        if(!fullname || !email || !password){
            return res.status(400).json({
              status:  "please fill all field"
            })
        }

        const userExist = await User.findOne({email});
        if(userExist){
            return  res.status(409).json({
                success:"false",
                status : "user already exits"
            })
        } 
         const salt_round=10;
        const hashPassword = await bcrypt.hash(password,salt_round);

        const newUser = await User.create({
            fullname,email,password:hashPassword
        })

       

        res.status(201).json({
            status : "new user created"
        })


    } catch (error) {
        console.error("Signup error",error);
       return  res.status(500).json ({
        status : "internal server error"
       })
    }finally{

    }
} 

//login Routes
export const login = async (req , res )=>{
    try {
        const {email , password} = req.body;

        if(!email || !password){
            return res.status(400).json({
                 success :false,
                 status :"All fields are required",
               
            })
        }
            const userExits = await User.findOne({email})
            if(!userExits){
                return res.status(401).json({
                 success :false,
                 status :"User doesn't exists",
                })
            }

            const isMatch = await bcrypt.compare(password,userExits.password);
           if(!isMatch){
            return res.status(400).json({
                 success :false,
                 status :"Invalid User or Password",
                })
           }
        
           const token = jwt.sign({id:User._id},process.env.JSON_SECRET_KEY,{
            expiresIn:"2h",
           });
   res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: User._id,
        fullName: User.fullName,
        email: User.email,
      },
    });
        
    } catch (error) {
          console.error("login error",error);
       return  res.status(500).json ({
        status : "internal server error"
       })
    }
    finally{

    }
}