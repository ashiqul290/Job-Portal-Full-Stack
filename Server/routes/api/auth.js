const express = require("express");
const { check } = require("express-validator");
const authController = require("../../controllers/authController");
const upload = require("../../middleware/uploadMiddleware");
const validate = require("../../middleware/validationMiddleware");

const router = express.Router();

// @route   POST /api/auth/register
router.post(
  "/register",
  upload.single("avatar"),
  [
    check("name", "Name is required").not().isEmpty(),
    check("email", "Please include a valid email").isEmail(),
    check("password", "Please enter a password with 6 or more characters").isLength({ min: 6 }),
    validate,
  ],
  authController.register
);

// @route   POST /api/auth/login
router.post(
  "/login",
  [
    check("email", "Please include a valid email").isEmail(),
    check("password", "Password is required").exists(),
    validate,
  ],
  authController.login
);

// @route   POST /api/auth/logout
router.post("/logout", authController.logout);

module.exports = router;
