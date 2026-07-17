const Comment = require("../models/Comment");
const Article = require("../models/Article");

// @desc    Get comments for an article
// @route   GET /api/comments/article/:articleId
// @access  Public
exports.getCommentsByArticle = async (req, res, next) => {
  try {
    const comments = await Comment.find({ article: req.params.articleId })
      .populate("user", "name email avatar")
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new comment
// @route   POST /api/comments
// @access  Private
exports.createComment = async (req, res, next) => {
  try {
    const { articleId, content } = req.body;

    if (!articleId || !content) {
      res.status(400);
      throw new Error("Article ID and content are required");
    }

    // Check if article exists
    const article = await Article.findById(articleId);
    if (!article) {
      res.status(404);
      throw new Error("Article not found");
    }

    // Create comment
    let comment = await Comment.create({
      article: articleId,
      user: req.user._id,
      content,
    });

    // Populate user details before returning
    comment = await comment.populate("user", "name email avatar");

    res.status(201).json(comment);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a comment
// @route   DELETE /api/comments/:id
// @access  Private
exports.deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      res.status(404);
      throw new Error("Comment not found");
    }

    // Check user is author of comment
    if (comment.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error("User not authorized to delete this comment");
    }

    await comment.deleteOne();

    res.status(200).json({ message: "Comment removed successfully" });
  } catch (error) {
    next(error);
  }
};
