import User from "../models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";  


export const register = async (req, res) => {
  try {
    console.log("check>>>>>>",req.body);
    const { username, email, password } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "Email already exists" });
    }       
    const hashPassword = bcrypt.hashSync(password, 10);
    const user = await User.create({
      username,
      email,
      password: hashPassword     
    });
    res.status(201).json({
      
        username: user.username,        
        email: user.email,
        role: user.role,
        token: generateToken(user)
    });
    } catch (err) {
    res.status(500).json({ message: "Server error" });
    }
};
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user)
    });
    } catch (err) {
    res.status(500).json({ message: "Server error" });
    }
};
