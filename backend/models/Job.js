import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: String,

    requiredSkills: [String],

    preferredSkills: [String],

    minExperience: Number,

    description: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Job", jobSchema);