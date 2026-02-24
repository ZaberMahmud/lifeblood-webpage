import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  // Basic Information (existing)
  name: {
    type: String,
    required: true,
    minlength: 3,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  mobile: {
    type: String,
    required: true,
    match: /^[0-9]{10}$/,
  },
  bloodType: {
    type: String,
    required: true,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },

  // Profile Information (new additions)
  profileCompleted: {
    type: Boolean,
    default: false
  },
  lastDonationDate: {
    type: Date
  },
  address: {
    street: String,
    city: String,
    state: String,
    postalCode: String
  },
  healthInfo: {
    weight: Number,         // in kg
    height: Number,         // in cm
    hasDonatedBefore: Boolean
  },
  donations: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Donation' 
  }]
}, { 
  timestamps: true 
});

export default mongoose.model("UserData", userSchema);