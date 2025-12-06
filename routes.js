const express = require("express");
const path = require("path");
const apiRoutes = express.Router();
const multer = require("multer");
const fs = require("fs");

// ==================================================================
// CONTROLLERS  
// ==================================================================
const taskController = require("./Controllers/task");
const authController = require("./Controllers/auth");
const categoryController = require("./Controllers/category");
const departmentController = require("./Controllers/department");
const priorityController = require("./Controllers/priority");
const statusController = require("./Controllers/status");
const { verifyToken, tokenData } = require("./configuration/verification");

// ========================================= AUTH ROUTES ==================================
console.log("In routes.js file for auth routes");
apiRoutes.post("/auth/register", authController.register);
apiRoutes.post("/auth/login", authController.login);
apiRoutes.get("/auth/profile", verifyToken, authController.getProfile);
apiRoutes.get("/auth/verify", authController.verifyToken);
apiRoutes.post("/auth/refresh-token", authController.refreshToken);

// ========================================= Multer ==================================

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

// ========================================= TASK ROUTES ==================================
console.log("In routes.js file for task routes");
apiRoutes.post("/CreateTask", taskController.CreateTask);
apiRoutes.get("/GetTask", taskController.GetTask);
apiRoutes.put(
  "/UpdateTask/:id",
  
  taskController.UpdateTask
);
apiRoutes.delete(
  "/DeleteTask/:id",
  verifyToken,
  taskController.DeleteTask
);

// ========================================= FILE UPLOAD ROUTES ==================================
apiRoutes.post("/upload", upload.single("file"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }
    res.json({
      message: "File uploaded successfully",
      filename: req.file.filename,
      path: req.file.path,
    });
  } catch (error) {
    res.status(500).json({ message: "Error uploading file" });
  }
});

apiRoutes.post("/upload-multiple", upload.array("files", 5), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }
    const filenames = req.files.map((file) => file.filename);
    res.json({
      message: "Files uploaded successfully",
      filenames: filenames,
    });
  } catch (error) {
    res.status(500).json({ message: "Error uploading files" });
  }
});

// ========================================= MASTER ROUTES ==================================
console.log("In routes.js file for master routes");


// Category Routes (with image upload - max 2 images)
apiRoutes.post("/master/category", upload.array("images", 2), categoryController.CreateCategory);
apiRoutes.get("/master/category", categoryController.GetCategory);
apiRoutes.put("/master/category/:id", upload.array("images", 2), categoryController.UpdateCategory);
apiRoutes.delete("/master/category/:id", categoryController.DeleteCategory);

// Department Routes
apiRoutes.post("/master/department", departmentController.CreateDepartment);
apiRoutes.get("/master/department", departmentController.GetDepartment);
apiRoutes.put("/master/department/:id", departmentController.UpdateDepartment);
apiRoutes.delete("/master/department/:id", departmentController.DeleteDepartment);

// Priority Routes
apiRoutes.post("/master/priority", priorityController.CreatePriority);
apiRoutes.get("/master/priority", priorityController.GetPriority);
apiRoutes.put("/master/priority/:id", priorityController.UpdatePriority);
apiRoutes.delete("/master/priority/:id", priorityController.DeletePriority);

// Status Routes
apiRoutes.post("/master/status", statusController.CreateStatus);
apiRoutes.get("/master/status", statusController.GetStatus);
apiRoutes.put("/master/status/:id", statusController.UpdateStatus);
apiRoutes.delete("/master/status/:id", statusController.DeleteStatus);

module.exports = apiRoutes;


