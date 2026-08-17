const mongoose = require('mongoose');

const teamProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    teamName: {
      type: String,
      required: true,
      default: 'Metro City FC',
    },
    logo: {
      type: String,
      default: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=300&q=80',
    },
    stadium: {
      type: String,
      default: 'Metro Stadium Arena',
    },
    location: {
      type: String,
      default: 'London, United Kingdom',
    },
    league: {
      type: String,
      default: 'National Youth & Senior Premier League',
    },
    description: {
      type: String,
      default: 'Professional football organization committed to competitive excellence, tactical dominance, and fostering next-gen talent.',
    },
    squadSize: {
      type: Number,
      default: 26,
    },
    contactEmail: {
      type: String,
      default: 'recruitment@metrocityfc.org',
    },
    contactPhone: {
      type: String,
      default: '+44 20 7946 0921',
    },
    website: {
      type: String,
      default: 'https://metrocityfc.org',
    },
    achievements: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model('TeamProfile', teamProfileSchema);
