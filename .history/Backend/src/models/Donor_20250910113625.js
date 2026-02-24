import mongoose from "mongoose";

const DonorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  bloodType: { type: String, required: true },
  age: { type: Number, required: true },
  location: { type: String, required: true },
  contact: { type: String, required: true },
  lastDonation: { type: String },
  applicationDate: { type: Date, required: true }
});

export default mongoose.model("Donor", DonorSchema);
