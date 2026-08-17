const mongoose = require('mongoose');

const scoutProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    organization: {
      type: String,
      default: 'Premier Scouting Network',
    },
    experience: {
      type: Number, // years
      default: 6,
    },
    specialization: {
      type: String,
      enum: ['Youth Football (U16-U21)', 'First Team Recruitment', 'Tactical & Data Analytics', 'International Talent Discovery'],
      default: 'Youth Football (U16-U21)',
    },
    regionsCovered: [String],
    savedPlayers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    scoutingNotesCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ScoutProfile', scoutProfileSchema);
