const mongoose = require('mongoose');

const playerProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    position: {
      type: String,
      enum: [
        'Goalkeeper',
        'Center Back',
        'Left Back',
        'Right Back',
        'Defensive Midfielder',
        'Central Midfielder',
        'Attacking Midfielder',
        'Left Winger',
        'Right Winger',
        'Striker',
        'Forward',
      ],
      default: 'Central Midfielder',
    },
    secondaryPosition: {
      type: String,
      default: 'Attacking Midfielder',
    },
    age: {
      type: Number,
      default: 20,
    },
    height: {
      type: Number, // in cm
      default: 180,
    },
    weight: {
      type: Number, // in kg
      default: 75,
    },
    preferredFoot: {
      type: String,
      enum: ['Right', 'Left', 'Both'],
      default: 'Right',
    },
    currentTeam: {
      type: String,
      default: 'Free Agent',
    },
    experience: {
      type: Number, // years
      default: 4,
    },
    jerseyNumber: {
      type: Number,
      default: 10,
    },
    playingStyle: {
      type: String,
      default: 'Box-to-box playmaker with quick vision and high stamina',
    },
    preferredFormation: {
      type: String,
      default: '4-3-3',
    },
    skills: {
      dribbling: { type: Number, default: 80 },
      passing: { type: Number, default: 85 },
      shooting: { type: Number, default: 78 },
      ballControl: { type: Number, default: 82 },
      speed: { type: Number, default: 84 },
      stamina: { type: Number, default: 88 },
      tackling: { type: Number, default: 70 },
      crossing: { type: Number, default: 79 },
      heading: { type: Number, default: 68 },
      positioning: { type: Number, default: 83 },
    },
    statistics: {
      matchesPlayed: { type: Number, default: 32 },
      goals: { type: Number, default: 14 },
      assists: { type: Number, default: 18 },
      cleanSheets: { type: Number, default: 0 },
      minutesPlayed: { type: Number, default: 2750 },
      yellowCards: { type: Number, default: 3 },
      redCards: { type: Number, default: 0 },
    },
    achievements: [
      {
        tournament: String,
        award: String,
        year: String,
        description: String,
      },
    ],
    education: [
      {
        institution: String,
        degree: String,
        year: String,
      },
    ],
    videos: [
      {
        title: String,
        url: String,
        type: { type: String, enum: ['match', 'highlights', 'training'], default: 'highlights' },
        thumbnail: String,
      },
    ],
    certificates: [
      {
        title: String,
        issuer: String,
        year: String,
        fileUrl: String,
      },
    ],
    socialLinks: {
      instagram: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      youtube: { type: String, default: '' },
      website: { type: String, default: '' },
    },
    performanceScore: {
      type: Number,
      default: 82,
    },
    profileCompletion: {
      type: Number,
      default: 85,
    },
  },
  { timestamps: true }
);

// Calculate AthleteX Performance Score
playerProfileSchema.methods.calculateScore = function () {
  const s = this.skills;
  const stats = this.statistics;
  let skillAvg =
    (s.dribbling +
      s.passing +
      s.shooting +
      s.ballControl +
      s.speed +
      s.stamina +
      s.tackling +
      s.crossing +
      s.heading +
      s.positioning) /
    10;

  // Stat impact (weight based on positions)
  let statImpact = 0;
  if (this.position === 'Goalkeeper') {
    statImpact = Math.min(15, (stats.cleanSheets * 1.5) + (stats.matchesPlayed * 0.1));
  } else if (['Striker', 'Forward', 'Left Winger', 'Right Winger'].includes(this.position)) {
    statImpact = Math.min(15, (stats.goals * 0.5) + (stats.assists * 0.3));
  } else {
    statImpact = Math.min(15, (stats.assists * 0.4) + (stats.goals * 0.3) + (stats.matchesPlayed * 0.1));
  }

  const score = Math.round(Math.min(99, Math.max(50, skillAvg * 0.85 + statImpact)));
  this.performanceScore = score;
  return score;
};

module.exports = mongoose.model('PlayerProfile', playerProfileSchema);
