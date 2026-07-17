const Contact = require("../models/Contact");

// @desc    Submit a contact inquiry
// @route   POST /api/contacts
// @access  Public
exports.createContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      res.status(400);
      throw new Error("All fields are required");
    }

    const contact = await Contact.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      message: "Contact inquiry submitted successfully",
      contact,
    });
  } catch (error) {
    next(error);
  }
};
