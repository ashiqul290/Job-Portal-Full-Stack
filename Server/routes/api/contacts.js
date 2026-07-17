const express = require("express");
const { check } = require("express-validator");
const contactController = require("../../controllers/contactController");
const validate = require("../../middleware/validationMiddleware");

const router = express.Router();

// @route   POST /api/contacts
router.post(
  "/",
  [
    check("name", "Name is required").not().isEmpty(),
    check("email", "Please include a valid email").isEmail(),
    check("subject", "Subject is required").not().isEmpty(),
    check("message", "Message is required").not().isEmpty(),
    validate,
  ],
  contactController.createContact
);

module.exports = router;
