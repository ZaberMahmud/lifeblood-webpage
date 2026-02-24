import express from "express";
import { getUserDetails, loginUser, logout, registerUser, applyDonor } from "../controllers/UserController.js";
import { getDonors } from "../controllers/UserController.js";
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getUserDetails", getUserDetails);
router.post("/logout", logout);

// NEW route
router.post("/applyDonor", applyDonor);

export default router;
router.get("/donors", getDonors);