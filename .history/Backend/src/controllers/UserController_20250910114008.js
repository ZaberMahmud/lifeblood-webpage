import User from "../models/User.js";
import Donor from "../models/Donor.js"; 
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const registerUser = async (req, res) => {
  try {
    const { name, email, mobile, bloodType, password } = req.body;

    if (!name || !email || !mobile || !bloodType || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      mobile,
      bloodType,
      password: hashed
    });

    await user.save();

    res.status(201).json({
      message: "User Registered Successfully",
      user: {
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        bloodType: user.bloodType
      }
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error.",
      error: error.message
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not exists" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Password" });
    }

    const token = jwt.sign({ userID: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d"
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "Lax",
      maxAge: 1 * 24 * 60 * 60 * 1000
    });

    res.status(200).json({
      message: "Login Successfull",
      token
    });
  } catch (error) {
    res.status(500).json({ message: "Server error.", error });
  }
};

export const getUserDetails = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "Token missing" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findOne({ _id: decoded.userID }).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User Not Found" });
    }

    res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
};

export const logout = async (req, res) => {
  try {
    res.cookie("token", "", {
      httpOnly: true,
      secure: false,
      sameSite: "Lax",
      expires: new Date(0)
    });

    res.status(200).json({ message: "Logout Successfull" });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
};

// Apply to be a donor (now status = "Available")
export const applyDonor = async (req, res) => {
  try {
    const { userId, name, email, bloodType, age, location, contact, lastDonation } = req.body;

    if (!userId || !name || !email || !bloodType || !age || !location || !contact) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await Donor.findOne({ $or: [{ userId }, { email }] });
    if (existing) {
      return res.status(400).json({ message: "You have already applied to be a donor!" });
    }

    const donor = new Donor({
      userId,
      name,
      email,
      bloodType,
      age,
      location,
      contact,
      lastDonation,
      applicationDate: new Date(),
      status: "Available" // immediately available
    });

    await donor.save();

    res.status(201).json({ message: "Application submitted successfully!", donor });
  } catch (error) {
    console.error("ApplyDonor error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all donors
export const getDonors = async (req, res) => {
  try {
    const donors = await Donor.find().sort({ applicationDate: -1 });
    res.status(200).json(donors);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
