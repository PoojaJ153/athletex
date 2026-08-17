const mongoose = require('mongoose');

const coachProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    experience: {
      type: Number, // years
      default: 8,
    },
    certifications: [
      {
        title: String,
        issuer: String,
        year: String,
      },
    ],
    specialization: {
      type: String,
      enum: ['Tactical Head Coach', 'Youth Development', 'Fitness & Conditioning', 'Goalkeeping Coach', 'Attacking Coach', 'Defensive Specialist'],
      default: 'Tactical Head Coach',
    },
    currentTeam: {
      type: String,
      default: 'Metro City FC',
    },
    philosophy: {
      type: String,
      default: 'High-intensity pressing with swift counter-transitions and positional play',
    },
    preferredFormation: {
      type: String,
      default: '4-3-3',
    },
    achievements: [
      {
        tournament: String,
        award: String,
        year: String,
      },
    ],
    socialLinks: {
      linkedin: { type: String, default: '' },
      twitter: { type: String, default: '' },
      website: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CoachProfile', coachProfileSchema);
