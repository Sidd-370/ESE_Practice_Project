import mongoose from "mongoose";

const candidateSchema = new mongoose.Schema(
  {
    name: String,

    email: String,

    skills: [String],

    experience: Number,

    bio: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Candidate", candidateSchema);