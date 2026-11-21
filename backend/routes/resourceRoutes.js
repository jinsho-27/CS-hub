
import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

import Resource from "../models/Resource.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDirectory = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDirectory);
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9);

    cb(null, uniqueName + path.extname(file.originalname).toLowerCase());
  },
});

const fileFilter = (req, file, cb) => {
  const allowedExtensions = [
    ".pdf",
    ".doc",
    ".docx",
    ".ppt",
    ".pptx",
  ];

  const extension = path.extname(file.originalname).toLowerCase();

  if (allowedExtensions.includes(extension)) {
    cb(null, true);
  } else {
    cb(new Error("Only PDF, DOC, DOCX, PPT and PPTX files are allowed."));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

// Get all study materials
router.get("/", async (req, res) => {
  try {
    const resources = await Resource.find()
      .populate("uploadedBy", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: resources.length,
      resources,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Upload study material (Faculty/Admin only)
router.post(
  "/",
  protect,
  authorize("faculty", "admin"),
  upload.single("file"),
  async (req, res) => {
    try {
      const { title, subject, category, description } = req.body;

      if (!title || !subject || !req.file) {
        return res.status(400).json({
          success: false,
          message: "Title, subject and file are required.",
        });
      }

      const resource = await Resource.create({
        title,
        subject,
        category,
        description,
        fileUrl: `/uploads/${req.file.filename}`,
        uploadedBy: req.user._id,
      });

      res.status(201).json({
        success: true,
        message: "Study material uploaded successfully.",
        resource,
      });
    } catch (error) {
  console.error("RESOURCE UPLOAD ERROR:", error);

  res.status(500).json({
    success: false,
    message: error.message,
  });
}
  }
);

export default router;
