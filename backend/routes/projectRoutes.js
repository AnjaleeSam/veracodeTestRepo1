import express from "express";
import Project from "../modules/Project.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// CREATE Project with image upload
router.post("/", upload.fields([
  { name: "coverImage", maxCount: 1 },
  { name: "images", maxCount: 5 }
]), async (req, res) => {
  try {
    const { name, date, description, linkedinLink, githubLink, directLink, techStack, category, status, tags } = req.body;

    const newProject = new Project({
      name,
      date,
      description,
      linkedinLink,
      githubLink,
      directLink,
      techStack: techStack ? techStack.split(",") : [],
      category,
      status,
      tags: tags ? tags.split(",") : [],
      coverImage: req.files.coverImage ? req.files.coverImage[0].path : null,
      images: req.files.images ? req.files.images.map(file => file.path) : []
    });

    await newProject.save();
    res.status(201).json(newProject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ all projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE Project (with image upload support)
router.put("/:id", upload.fields([
  { name: "coverImage", maxCount: 1 },
  { name: "images", maxCount: 5 }
]), async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (req.files.coverImage) {
      updateData.coverImage = req.files.coverImage[0].path;
    }
    if (req.files.images) {
      updateData.images = req.files.images.map(file => file.path);
    }

    const updatedProject = await Project.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updatedProject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE Project
router.delete("/:id", async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Project deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
