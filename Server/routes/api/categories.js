const express = require("express");
const categoryController = require("../../controllers/categoryController");

const router = express.Router();

// @route   GET /api/categories
router.get("/", categoryController.getCategories);

// @route   GET /api/categories/:slug
router.get("/:slug", categoryController.getCategoryBySlug);

module.exports = router;
