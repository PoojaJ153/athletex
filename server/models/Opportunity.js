const mongoose = require('mongoose');

const opportunitySchema = new mongoose.Schema(
  {
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Opportunity title is required'],
      trim: true,
    },
    organization: {
      type: String,
      required: [true, 'Organization name is required'],
    },
    type: {
      type: String,
      enum: [
        'Club Trials',
        'Academy Recruitment',
        'Scouting Showcase',
        'Coaching Job',
        'Tournament',
        'Training Camp',
        'Scholarship',
        'Semi-Pro Trial',
      ],
      default: 'Club Trials',
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    requirements: {
      positions: [String],
      ageMin: { type: Number, default: 16 },
      ageMax: { type: Number, default: 24 },
      skills: [String],
      experienceYears: { type: Number, default: 2 },
    },
    compensation: {
      type: String,
      default: 'Full Scholarship / Contract Basis',
    },
    deadline: {
      type: Date,
      required: [true, 'Deadline is required'],
    },
    startDate: {
      type: Date,
    },
    slotsAvailable: {
      type: Number,
      default: 5,
    },
    status: {
      type: String,
      enum: ['Active', 'Closed', 'Draft'],
      default: 'Active',
    },
    savedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    viewsCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Opportunity', opportunitySchema);
