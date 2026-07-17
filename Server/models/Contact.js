const mongoose = require("mongoose");

const ContactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please add your name"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Please add your email"],
      trim: true,
      lowercase: true,
    },
    subject: {
      type: String,
      required: [true, "Please add a subject"],
      trim: true,
    },
    message: {
      type: String,
      required: [true, "Please add your message"],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Contact", ContactSchema);
