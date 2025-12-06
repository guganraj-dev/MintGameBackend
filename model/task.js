const mongoose = require("mongoose");
const { Schema } = mongoose;

const taskSchema = new Schema(
  {
    taskName: {
      type: String,
      trim: true,
      required: true,
    },
    taskShortName: {
      type: String,
      trim: true,
      required: true,
      unique: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { versionKey: false, timestamps: true }
);

const taskModel = mongoose.model(
  "tasks",
  taskSchema,
  "tasks"
);

module.exports = taskModel;


