import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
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
    required: function() { return this.role === 'user'; },
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  role: {
    type: String,
    required: true,
    enum: ['user', 'hospital'],
    default: 'user'
  },
  // Hospital-specific fields
  hospitalName: {
    type: String,
    required: function() { return this.role === 'hospital'; }
  },
  licenseNumber: {
    type: String,
    required: function() { return this.role === 'hospital'; },
    unique: true
  },
  address: {
    type: String,
    required: function() { return this.role === 'hospital'; }
  },
  contactPerson: {
    type: String,
    required: function() { return this.role === 'hospital'; }
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  // Common fields
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

export default mongoose.model("UserData", userSchema);