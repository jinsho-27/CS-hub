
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

// Delete a locally stored uploaded file safely
const removeUploadedFile = (fileUrl) => {
  if (!fileUrl || !fileUrl.startsWith("/uploads/")) return;

  const filename = path.basename(fileUrl);
  const filePath = path.join(uploadDirectory, filename);

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDirectory);
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9);

    cb(
      null,
      uniqueName + path.extname(file.originalname).toLowerCase()
    );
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
        if (req.file) removeUploadedFile(`/uploads/${req.file.filename}`);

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
      if (req.file) removeUploadedFile(`/uploads/${req.file.filename}`);

      console.error("RESOURCE UPLOAD ERROR:", error);

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

// Edit study material (Admin only)
router.put(
  "/:id",
  protect,
  authorize("admin"),
  upload.single("file"),
  async (req, res) => {
    try {
      const { title, subject, category, description } = req.body;

      const resource = await Resource.findById(req.params.id);

      if (!resource) {
        if (req.file) removeUploadedFile(`/uploads/${req.file.filename}`);

        return res.status(404).json({
          success: false,
          message: "Study material not found.",
        });
      }

      if (title !== undefined) resource.title = title;
      if (subject !== undefined) resource.subject = subject;
      if (category !== undefined) resource.category = category;
      if (description !== undefined) resource.description = description;

      if (req.file) {
        const oldFileUrl = resource.fileUrl;

        resource.fileUrl = `/uploads/${req.file.filename}`;

        await resource.save();

        removeUploadedFile(oldFileUrl);
      } else {
        await resource.save();
      }

      res.status(200).json({
        success: true,
        message: "Study material updated successfully.",
        resource,
      });
    } catch (error) {
      if (req.file) removeUploadedFile(`/uploads/${req.file.filename}`);

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

// Delete study material (Admin only)
router.delete("/:id", protect, authorize("admin"), async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: "Study material not found.",
      });
    }

    const oldFileUrl = resource.fileUrl;

    await resource.deleteOne();

    removeUploadedFile(oldFileUrl);

    res.status(200).json({
      success: true,
      message: "Study material deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;
