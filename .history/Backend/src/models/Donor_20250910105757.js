import mongoose from "mongoose";

const donorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  bloodType: { type: String, required: true },
  age: { type: Number, required: true },
  location: { type: String, required: true },
  contact: { type: String, required: true },
  lastDonation: { type: Date },
  applicationDate: { type: Date, default: Date.now },
  status: { type: String, default: "Pending" }
});

export default mongoose.model("Donor", donorSchema);
