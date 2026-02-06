const express = require("express");
const router = express.Router();
const articleController = require("../controllers/articleController");

/**
 * Article Routes
 * Base URL: /api/articles
 */

// Public Routes
router.get("/published", articleController.getPublishedArticles);
router.get("/search", articleController.searchArticles);
router.get("/:id", articleController.getArticleById);
router.get("/:id/like", articleController.likeArticle);

// Admin Routes
router.get("/", articleController.getAllArticles);
router.post("/create", articleController.createArticle);
router.put("/:id", articleController.updateArticle);
router.delete("/:id", articleController.deleteArticle);
router.patch("/toggle-status/:id", articleController.toggleStatus);

// Statistics
router.get("/stats/overview", articleController.getStats);

module.exports = router;
