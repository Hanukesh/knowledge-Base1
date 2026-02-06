const Article = require("../models/Article");

/**
 * Get all published articles
 * GET /api/articles/published
 */
exports.getPublishedArticles = async (req, res) => {
  try {
    const articles = await Article.find({ status: "published" })
      .sort({ createdAt: -1 })
      .limit(100);

    res.json(articles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get all articles (admin)
 * GET /api/articles/all
 */
exports.getAllArticles = async (req, res) => {
  try {
    const { status, sortBy } = req.query;
    let query = {};

    if (status && status !== "all") {
      query.status = status;
    }

    let sortOrder = { createdAt: -1 };
    if (sortBy === "views") {
      sortOrder = { views: -1 };
    } else if (sortBy === "likes") {
      sortOrder = { likes: -1 };
    }

    const articles = await Article.find(query).sort(sortOrder);

    res.json(articles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get single article by ID
 * GET /api/articles/:id
 */
exports.getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ error: "Article not found" });
    }

    // Increment views
    article.views += 1;
    await article.save();

    res.json(article);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Create new article
 * POST /api/articles/create
 */
exports.createArticle = async (req, res) => {
  try {
    const { title, content, createdBy, role, tags } = req.body;

    // Validation
    if (!title || !content) {
      return res.status(400).json({ error: "Title and content are required" });
    }

    const article = new Article({
      title,
      content,
      createdBy: createdBy || "Admin",
      role: role || "Trainer",
      tags: Array.isArray(tags) ? tags : tags ? tags.split(",").map(t => t.trim()) : [],
      status: "draft",
      versions: []
    });

    await article.save();

    res.status(201).json({
      message: "Article created as draft",
      article
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Update article
 * PUT /api/articles/:id
 */
exports.updateArticle = async (req, res) => {
  try {
    const { title, content, createdBy, role, tags, status } = req.body;

    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ error: "Article not found" });
    }

    // Save current snapshot into versions before applying updates
    try {
      const snapshot = {
        title: article.title,
        content: article.content,
        createdBy: article.createdBy,
        role: article.role,
        tags: article.tags,
        status: article.status,
        modifiedAt: new Date()
      };
      // prepend snapshot to versions array (keep newest first)
      article.versions = article.versions || [];
      article.versions.unshift(snapshot);
      // cap versions to a reasonable number (e.g., 50)
      if (article.versions.length > 50) article.versions = article.versions.slice(0, 50);
    } catch (verr) {
      console.warn('Failed to save version snapshot', verr.message || verr);
    }

    // Update fields
    if (title) article.title = title;
    if (content) article.content = content;
    if (createdBy) article.createdBy = createdBy;
    if (role) article.role = role;
    if (tags) article.tags = Array.isArray(tags) ? tags : tags.split(",").map(t => t.trim());
    if (status) article.status = status;

    await article.save();

    res.json({
      message: "Article updated successfully",
      article
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Delete article
 * DELETE /api/articles/:id
 */
exports.deleteArticle = async (req, res) => {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);

    if (!article) {
      return res.status(404).json({ error: "Article not found" });
    }

    res.json({
      message: "Article deleted successfully",
      article
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Toggle article status (publish/unpublish)
 * PATCH /api/articles/toggle-status/:id
 */
exports.toggleStatus = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ error: "Article not found" });
    }

    // Toggle between draft and published
    article.status = article.status === "published" ? "draft" : "published";
    await article.save();

    res.json({
      message: `Article ${article.status === "published" ? "published" : "unpublished"}`,
      article
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Search articles
 * GET /api/articles/search?q=query
 */
exports.searchArticles = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ error: "Search query is required" });
    }

    // Search in title, content, and tags
    const articles = await Article.find({
      $or: [
        { title: { $regex: q, $options: "i" } },
        { content: { $regex: q, $options: "i" } },
        { tags: { $in: [new RegExp(q, "i")] } }
      ],
      status: "published"
    }).limit(50);

    res.json(articles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Like article
 * PATCH /api/articles/:id/like
 */
exports.likeArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ error: "Article not found" });
    }

    article.likes += 1;
    await article.save();

    res.json({
      message: "Article liked",
      likes: article.likes
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get article statistics
 * GET /api/articles/stats/overview
 */
exports.getStats = async (req, res) => {
  try {
    const totalArticles = await Article.countDocuments();
    const publishedArticles = await Article.countDocuments({ status: "published" });
    const draftArticles = await Article.countDocuments({ status: "draft" });
    const totalViews = await Article.aggregate([
      { $group: { _id: null, totalViews: { $sum: "$views" } } }
    ]);
    const totalLikes = await Article.aggregate([
      { $group: { _id: null, totalLikes: { $sum: "$likes" } } }
    ]);

    res.json({
      totalArticles,
      publishedArticles,
      draftArticles,
      totalViews: totalViews[0]?.totalViews || 0,
      totalLikes: totalLikes[0]?.totalLikes || 0
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
