import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  date: { type: String, required: true },
  description: { type: String, required: true },
  linkedinLink: { type: String },
  githubLink: { type: String },
  directLink: { type: String },
  techStack: [String], 
  category: { type: String, enum: ["Web", "Mobile", "Backend", "Data Science", "Other"], default: "Web" },
  status: { type: String, enum: ["Completed", "In Progress", "Planned"], default: "Completed" },
  thumbnail: String,
  tags: [String],
  createdBy: { type: String, default: "Me" },
  coverImage: { type: String },
  images: [String],
}, { timestamps: true });

export default mongoose.model("Project", projectSchema);
