const user = require("../model/user");
const User=require("../model/user");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

const createAccount=async(req,res)=>{

    try{
        const {name,email,password}=req.body
        const checkuser=await User.find({email})
        if(!checkuser){
            return res.status(401).send("user is already login")
        }
        const hashpassword=await bcrypt.hash(password,12);
        const userdata=await User.create({
        name,email,password:hashpassword
    })
    res.json({
        message:"Account Created successfully",
        userdata
    })
    }
    catch(e){
        res.send(e);
    }
}
const login=async (req,res) => {
    try{
        const {email,password}=req.body;
        const userdata = await
        User.findOne({email});
        if(!userdata){
            throw new Error ("user is not found");
        }
   
        const token=await jwt.sign(
            {id:userdata._id},
            process.env.secret_code,
            {expiresIn:"24h"}
        )

        res.json({
            message:"Login",
            userdata,
            token
        })
    }
    catch(error){
        res.send({message:error.message});
    }
}
module.exports={createAccount,login}