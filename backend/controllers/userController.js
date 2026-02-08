import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
import userModel from "../models/userModel.js";




const createToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET)
}


// login user
const loginUser = async (req,res) => {
    const {email, password} = req.body;

    try {
        const user = await userModel.findOne({email})

        if(!user){
            return res.json({success:false, message:"User not found"})
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.json({success:false, message:"Incorrect password"})
        }
        const token = createToken(user._id);
        res.cookie("token", token , {httpOnly: true, secure:true, sameSite:"strict"}).json({success:true, message:"User logged in successfully"});
    } catch (error) {
        console.log(error);
        res.json({success:false, message:"error"})
    }
}

// register user
const registerUser = async (req,res) => {
    const {name, email, password} = req.body;

    try {
        // checking if user already exists
        const existingUser = await userModel.findOne({email});
        if(existingUser){
            return res.json({success:false, message:"User already exists"});
        }

        // validating email and password
        if(!validator.isEmail(email)){
            return res.json({success:false, message:"Invalid Email"});
        }

        if(password.length < 8){
            return res.json({success:false, message:"please enter a strong password"});
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await userModel.create({
            name,
            email,
            password: hashedPassword,
        })

        const user = await newUser.save();
        const token = createToken(user._id);
        res.cookie("token", token , {httpOnly: true, secure:true, sameSite:"strict"}).json({success:true, message:"User logged in successfully"});
    } catch (error) {
        res.json({success:false, message:"error"})
    }
}

const logoutUser = (req, res) => {
    res.cookie("token", "").json({success:true, message:"User logged out successfully"});
    res.redirect("/");
}

export { loginUser, registerUser, logoutUser };