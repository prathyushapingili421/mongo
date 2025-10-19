import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      maxlength: [100, "Title cannot exceed 100 characters"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    dueDate: {
      type: Date,
      required: [true, "Due date is required"],
    },
    category: {
      type: String,
      enum: ["Work", "Personal", "Shopping", "Health", "Other"],
      required: [true, "Category is required"],
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt automatically
  }
);

const Task = mongoose.model("Task", taskSchema);

export default Task;
