const Article = require("../models/Article");

// @desc    Get all articles with filters, search, pagination, sorting
// @route   GET /api/articles
// @access  Public
exports.getArticles = async (req, res, next) => {
  try {
    let query = {};

    // 1. Category Filter
    if (req.query.category) {
      query.category = req.query.category;
    }

    // 2. Search query (regex search in title, summary, content)
    if (req.query.search) {
      const searchRegex = new RegExp(req.query.search, "i");
      query.$or = [
        { title: searchRegex },
        { summary: searchRegex },
        { content: searchRegex },
      ];
    }

    // 3. Sorting
    let sortBy = { createdAt: -1 }; // default
    if (req.query.sort) {
      const sortParam = req.query.sort;
      if (sortParam.startsWith("-")) {
        sortBy = { [sortParam.substring(1)]: -1 };
      } else {
        sortBy = { [sortParam]: 1 };
      }
    }

    // 4. Pagination
    const page = req.query.page ? parseInt(req.query.page, 10) : null;
    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 10;
    const skip = page ? (page - 1) * limit : 0;

    if (page) {
      const total = await Article.countDocuments(query);
      const articles = await Article.find(query)
        .populate("category")
        .populate("author", "name email bio avatar")
        .sort(sortBy)
        .skip(skip)
        .limit(limit);

      return res.status(200).json({
        articles,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
        totalArticles: total,
      });
    } else {
      const articlesQuery = Article.find(query)
        .populate("category")
        .populate("author", "name email bio avatar")
        .sort(sortBy);

      if (req.query.limit) {
        articlesQuery.limit(parseInt(req.query.limit, 10));
      }

      const articles = await articlesQuery;
      return res.status(200).json(articles);
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get single article by slug & increment views
// @route   GET /api/articles/:slug
// @access  Public
exports.getArticleBySlug = async (req, res, next) => {
  try {
    const article = await Article.findOne({ slug: req.params.slug })
      .populate("category")
      .populate("author", "name email bio avatar");

    if (!article) {
      res.status(404);
      throw new Error(`Article not found with slug: ${req.params.slug}`);
    }

    // Increment views
    article.views += 1;
    await article.save();

    res.status(200).json(article);
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle like on an article
// @route   POST /api/articles/:id/like
// @access  Private
exports.likeArticle = async (req, res, next) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      res.status(404);
      throw new Error("Article not found");
    }

    const userId = req.user._id;
    const likeIndex = article.likes.indexOf(userId);

    if (likeIndex > -1) {
      // User already liked it, remove like
      article.likes.splice(likeIndex, 1);
    } else {
      // Add like
      article.likes.push(userId);
    }

    await article.save();
    res.status(200).json({ likes: article.likes });
  } catch (error) {
    next(error);
  }
};
