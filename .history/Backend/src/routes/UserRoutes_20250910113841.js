import express from "express";
import { getUserDetails, loginUser, logout, registerUser, applyDonor, getDonors } from "../controllers/UserController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getUserDetails", getUserDetails);
router.post("/logout", logout);

// Donor application
router.post("/applyDonor", applyDonor);

// Get all donors
router.get("/donors", getDonors);

export default router;
