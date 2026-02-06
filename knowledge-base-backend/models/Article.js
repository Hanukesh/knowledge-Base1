const mongoose = require("mongoose");

const ArticleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide a title"],
      trim: true,
      maxlength: [200, "Title cannot be more than 200 characters"]
    },
    content: {
      type: String,
      required: [true, "Please provide content"],
      minlength: [10, "Content must be at least 10 characters"]
    },
    createdBy: {
      type: String,
      default: "Admin",
      trim: true
    },
    role: {
      type: String,
      enum: ["Admin", "Trainer", "Developer", "Manager", "Other"],
      default: "Trainer"
    },
    tags: {
      type: [String],
      default: []
    },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft"
    },
    views: {
      type: Number,
      default: 0
    },
    likes: {
      type: Number,
      default: 0
    }
    ,
    // Version history: store previous snapshots of the article
    versions: {
      type: [
        new mongoose.Schema(
          {
            title: String,
            content: String,
            createdBy: String,
            role: String,
            tags: [String],
            status: String,
            modifiedAt: { type: Date, default: Date.now }
          },
          { _id: false }
        )
      ],
      default: []
    }
  },
  {
    timestamps: true
  }
);

// Index for better search performance
ArticleSchema.index({ title: "text", content: "text", tags: "text" });
ArticleSchema.index({ status: 1 });
ArticleSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Article", ArticleSchema);
