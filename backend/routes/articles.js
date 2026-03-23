// backend/routes/articles.js
const express = require("express");
const router = express.Router();
const Article = require("../models/Article");

// CREATE a new article
router.post("/", async (req, res) => {
  try {
    const newArticle = new Article(req.body);
    const saved = await newArticle.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: "Error creating article", err });
  }
});

// GET all articles
router.get("/", async (req, res) => {
  try {
    const articles = await Article.find().sort({ createdAt: -1 });
    res.json(articles);
  } catch (err) {
    res.status(500).json({ message: "Error fetching articles", err });
  }
});

// GET one article by ID
router.get("/:id", async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    res.json(article);
  } catch (err) {
    res.status(500).json({ message: "Error fetching article", err });
  }
});

// ✅ THIS LINE IS CRUCIAL
module.exports = router;