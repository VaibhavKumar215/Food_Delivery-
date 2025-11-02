import userModel from "../Models/userModel.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import validator from "validator";


export const loginUser = async(req,res)=>{
    const {email,password} = req.body
    try {
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Email and password are required" });
        }

        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ success: false, message: "User does not exist" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        const token = createToken(user._id);
        res.status(200).json({ success: true, message:"Login Successful",token, isAdmin: user.isAdmin });
    } catch (error) {
        console.error("Error in loginUser:", error.message);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET);
};

// Register User
export const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // Validate email and password format
        if (!validator.isEmail(email)) {
            return res.status(400).json({ success: false, message: "Please enter a valid email" });
        }
        if (password.length < 8) {
            return res.status(400).json({ success: false, message: "Please enter at least an 8-character password" });
        }

        // Check if the user already exists
        const exist = await userModel.findOne({ email });
        if (exist) {
            return res.status(409).json({ success: false, message: "User already exists" });
        }

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Save the new user
        const newUser = new userModel({
            name,
            email,
            password: hashedPassword,
        });
        const user = await newUser.save();

        // Create and send token
        const token = createToken(user._id);
        res.status(201).json({ success: true,message:"Successfully Signed in" ,token });

    } catch (error) {
        console.error("Error in registerUser:", error.message);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};
