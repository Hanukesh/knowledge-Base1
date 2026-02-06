const mongoose = require("mongoose");

const versionSchema = new mongoose.Schema({
  version: Number,
  content: String,
  updatedBy: String,
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },

    createdBy: { type: String, required: true }, // Admin / Trainer
    role: {
      type: String,
      enum: ["Admin", "Trainer"],
      required: true
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft"
    },

    tags: [String],
    versions: [versionSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Article", articleSchema);
