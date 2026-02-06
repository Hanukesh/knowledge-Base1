const express = require("express");
const Article = require("../models/Article");

const router = express.Router();


// 1️⃣ CREATE ARTICLE (Trainer / Admin)
router.post("/create", async (req, res) => {
  try {
    const article = new Article({
      title: req.body.title,
      content: req.body.content,
      createdBy: req.body.createdBy,
      role: req.body.role,
      tags: req.body.tags || [],
      status: req.body.status || "draft",

      versions: [
        {
          version: 1,
          content: req.body.content,
          updatedBy: req.body.createdBy
        }
      ]
    });

    await article.save();
    res.status(201).json(article);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 2️⃣ UPDATE ARTICLE + MAINTAIN VERSION
router.put("/update/:id", async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article)
      return res.status(404).json({ message: "Article not found" });

    article.versions.push({
      version: article.versions.length + 1,
      content: req.body.content,
      updatedBy: req.body.updatedBy
    });

    article.content = req.body.content;
    article.status = req.body.status || article.status;

    await article.save();
    res.json(article);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 3️⃣ SEARCH ARTICLES BY KEYWORD (User)
router.get("/search", async (req, res) => {
  try {
    const keyword = req.query.q;

    const articles = await Article.find({
      status: "published",
      $or: [
        { title: { $regex: keyword, $options: "i" } },
        { content: { $regex: keyword, $options: "i" } }
      ]
    });

    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 4️⃣ GET ALL PUBLISHED ARTICLES (Learner)
router.get("/published", async (req, res) => {
  const articles = await Article.find({ status: "published" });
  res.json(articles);
});


// 5️⃣ TOGGLE PUBLISH / DRAFT (Admin)
router.patch("/toggle-status/:id", async (req, res) => {
  const article = await Article.findById(req.params.id);

  article.status =
    article.status === "published" ? "draft" : "published";

  await article.save();
  res.json({ status: article.status });
});

module.exports = router;
