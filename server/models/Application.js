const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    opportunity: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Opportunity',
      required: true,
    },
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    position: {
      type: String,
      default: 'Central Midfielder',
    },
    experience: {
      type: Number,
      default: 3,
    },
    message: {
      type: String,
      required: [true, 'Application statement is required'],
      trim: true,
    },
    highlightVideoUrl: {
      type: String,
      default: '',
    },
    resumeUrl: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['Submitted', 'Under Review', 'Shortlisted', 'Accepted', 'Rejected'],
      default: 'Submitted',
    },
    reviewNotes: {
      type: String,
      default: '',
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

applicationSchema.index({ opportunity: 1, applicant: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);
