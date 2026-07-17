const express = require("express");
const articleController = require("../../controllers/articleController");
const { protect } = require("../../middleware/authMiddleware");

const router = express.Router();

// @route   GET /api/articles
router.get("/", articleController.getArticles);

// @route   GET /api/articles/:slug
router.get("/:slug", articleController.getArticleBySlug);

// @route   POST /api/articles/:id/like
router.post("/:id/like", protect, articleController.likeArticle);

module.exports = router;
