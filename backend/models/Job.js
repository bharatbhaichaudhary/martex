import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true, // e.g., 'sales', 'engineering'
    },
    location: {
      type: String,
      required: true, // e.g., 'New York, NY / Full time'
    },
    type: {
      type: String,
      default: "Full time", // e.g., 'Full time', 'Remote', 'Part time'
    },
    description: {
      type: String,
      required: true,
    },
    responsibilities: {
      type: [String], // Array of responsibilities
      default: [],
    },
    requirements: {
      type: [String], // Array of requirements
      default: [],
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Job = mongoose.model("Job", jobSchema);

export default Job;
