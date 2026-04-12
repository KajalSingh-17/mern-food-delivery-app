import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import validator from "validator";
import dotenv from "dotenv";

dotenv.config();

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({
        success: false,
        message: "User does not exist!",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({
        success: false,
        message: "Wrong password!",
      });
    }

    const token = createToken(user._id);
    // FIX: was returning undefined `name` and `email` — now using user.name / user.email
    return res.json({
      success: true,
      message: "Logged in successfully!",
      user: {
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const exists = await userModel.findOne({ email });
    if (exists) {
      return res.json({
        success: false,
        message: "User already exists!",
      });
    }
    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Email is invalid!",
      });
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&]).{8,}$/;
    if (!passwordRegex.test(password)) {
      return res.json({
        success: false,
        message:
          "Password must be 8+ chars, include 1 uppercase, 1 number, and 1 special character",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = createToken(user._id);
    return res.json({
      success: true,
      message: "Registered successfully!",
      user: {
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (err) {
    return res.json({
      success: false,
      message: err.message,
    });
  }
};

export { loginUser, registerUser };