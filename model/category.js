const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  color: { type: String, default: "#4CAF50" },
  images: [{ type: String, default: [] }],
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  levelId: { type: mongoose.Schema.Types.ObjectId, ref: "Status", default: null },
});

const Category = mongoose.model("Category", categorySchema);
module.exports = Category;
