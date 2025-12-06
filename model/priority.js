const mongoose = require("mongoose");

const prioritySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  color: { type: String, default: "#FF9800" },
  level: { type: Number, default: 1 },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const Priority = mongoose.model("Priority", prioritySchema);
module.exports = Priority;
