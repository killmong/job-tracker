const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    roleOrProjectTitle: {
      type: String,
      required: true,
      trim: true,
    },
    platform: {
      type: String,
      enum: [
        "LinkedIn",
        "Upwork",
        "Naukri",
        "Wellfound",
        "Direct Website",
        "Other",
      ],
      default: "Other",
    },
    jobUrl: {
      type: String,
      required: true,
    },
    workType: {
      type: String,
      enum: ["Full-time", "Part-time", "Freelance", "Contract"],
      default: "Full-time",
    },
    status: {
      type: String,
      enum: [
        "Applied",
        "Under Review",
        "Interviewing",
        "Offer",
        "Rejected",
        "Ghosted",
      ],
      default: "Applied",
    },
    compensation: {
      type: String,
      trim: true,
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
);

const Application = mongoose.model("Application", applicationSchema);

module.exports = Application;
