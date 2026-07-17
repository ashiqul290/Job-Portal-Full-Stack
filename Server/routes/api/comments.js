const express = require("express");
const { check } = require("express-validator");
const commentController = require("../../controllers/commentController");
const { protect } = require("../../middleware/authMiddleware");
const validate = require("../../middleware/validationMiddleware");

const router = express.Router();

// @route   GET /api/comments/article/:articleId
router.get("/article/:articleId", commentController.getCommentsByArticle);

// @route   POST /api/comments
router.post(
  "/",
  protect,
  [
    check("articleId", "Article ID is required").not().isEmpty(),
    check("content", "Comment content cannot be empty").not().isEmpty(),
    validate,
  ],
  commentController.createComment
);

// @route   DELETE /api/comments/:id
router.delete("/:id", protect, commentController.deleteComment);

module.exports = router;
