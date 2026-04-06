import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema({
  name: String,
  course: String,
  certificateId: String,
  date: String,
  ipfsCid: String,
  certHash: String,
  issuedBy: String,
});

export default mongoose.model("Certificate", certificateSchema);